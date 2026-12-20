-- All reads are scoped to a current assignment. Writes go through checked transactions.
create schema if not exists private;
grant usage on schema private to authenticated;
revoke all on function public.s360_join_class(text) from public, anon, authenticated;
alter function public.s360_join_class(text) security invoker;
revoke all on public.s360_classes, public.s360_teacher_classes, public.s360_student_classes,
  public.s360_lessons, public.s360_activities, public.s360_activity_submissions from public, anon, authenticated;
grant select(id, name, organization_id, created_at) on public.s360_classes to authenticated;
grant select on public.s360_teacher_classes, public.s360_student_classes, public.s360_lessons,
  public.s360_activities, public.s360_activity_submissions to authenticated;

drop policy class_create on public.s360_classes;
drop policy teacher_class_create on public.s360_teacher_classes;
drop policy lesson_create on public.s360_lessons;
drop policy activity_create on public.s360_activities;
drop policy submission_create on public.s360_activity_submissions;
drop policy submission_update on public.s360_activity_submissions;

create index if not exists s360_teacher_user on public.s360_teacher_classes(teacher_id,class_id);
create index if not exists s360_student_user on public.s360_student_classes(student_id,class_id);
create index if not exists s360_class_org on public.s360_classes(organization_id);
create index if not exists s360_lesson_class on public.s360_lessons(class_id,lesson_date);
create index if not exists s360_activity_lesson on public.s360_activities(lesson_id,available_on);
create index if not exists s360_answers_user on public.s360_activity_submissions(student_id,activity_id);

-- No client-supplied identity. The helper is outside the Data API to break circular RLS reads.
create or replace function private.s360_assigned(cid uuid, kind text)
returns boolean language sql stable security definer set search_path = '' as $$
 select exists (
   select 1 from public.s360_classes c join public.s360_memberships m on m.organization_id=c.organization_id
   where c.id=cid and m.active and m.role=kind and m.user_id=(select auth.uid())
   and ((kind='teacher' and exists(select 1 from public.s360_teacher_classes t where t.teacher_id=m.user_id and t.class_id=cid))
     or (kind='student' and exists(select 1 from public.s360_student_classes s where s.student_id=m.user_id and s.class_id=cid)))
 )
$$;
revoke all on function private.s360_assigned(uuid,text) from public, anon;
grant execute on function private.s360_assigned(uuid,text) to authenticated;

alter policy class_read on public.s360_classes using
 (private.s360_assigned(id,'teacher') or private.s360_assigned(id,'student'));
alter policy teacher_class_read on public.s360_teacher_classes using
 (teacher_id=(select auth.uid()) and private.s360_assigned(class_id,'teacher'));
alter policy student_class_read on public.s360_student_classes using
 (student_id=(select auth.uid()) and private.s360_assigned(class_id,'student'));
alter policy lesson_read on public.s360_lessons using
 (private.s360_assigned(class_id,'teacher') or (published_at<=now() and private.s360_assigned(class_id,'student')));

alter table public.s360_activities add column choices text[] check (cardinality(choices) between 2 and 4),
 add column closes_on date check (closes_on >= available_on);
alter table public.s360_activity_submissions add column is_correct boolean;
create table private.s360_keys (
 activity_id uuid primary key references public.s360_activities(id) on delete cascade,
 correct smallint not null check (correct between 0 and 3)
);
alter table private.s360_keys enable row level security;
revoke all on private.s360_keys from public, anon, authenticated;

create table public.s360_practice_results (
 id uuid primary key default gen_random_uuid(),
 lesson_id uuid not null references public.s360_lessons(id) on delete cascade,
 student_id uuid not null references auth.users(id) on delete cascade,
 score int not null, total int not null check (total>0 and score between 0 and total),
 completed_at timestamptz not null default now()
);
alter table public.s360_practice_results enable row level security;
revoke all on public.s360_practice_results from public, anon, authenticated;
grant select on public.s360_practice_results to authenticated;
create index s360_practice_history on public.s360_practice_results(student_id,lesson_id,completed_at desc);

alter policy activity_read on public.s360_activities using (
 exists(select 1 from public.s360_lessons l where l.id=s360_activities.lesson_id
   and (private.s360_assigned(l.class_id,'teacher') or
    (l.published_at<=now() and s360_activities.published_at<=now()
      and s360_activities.available_on <= (now() at time zone 'Africa/Lagos')::date
      and private.s360_assigned(l.class_id,'student'))))
);
alter policy submission_read on public.s360_activity_submissions using (
 student_id=(select auth.uid()) and exists (
 select 1 from public.s360_activities a join public.s360_lessons l on a.lesson_id=l.id
 where a.id=s360_activity_submissions.activity_id and private.s360_assigned(l.class_id,'student'))
);
create policy private_results on public.s360_practice_results for select to authenticated using (
 student_id=(select auth.uid()) and exists (select 1 from public.s360_lessons l
 where l.id=s360_practice_results.lesson_id and private.s360_assigned(l.class_id,'student'))
);

create function private.s360_teacher_info(org uuid) returns jsonb
language sql stable security definer set search_path = '' as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',c.id,'code',c.join_code,
  'keys',(select jsonb_object_agg(k.activity_id,k.correct) from private.s360_keys k
  join public.s360_activities a on a.id=k.activity_id join public.s360_lessons l on l.id=a.lesson_id
  where l.class_id=c.id and a.created_by=auth.uid() and a.published_at is null))), '[]'::jsonb)
 from public.s360_classes c where c.organization_id=org and private.s360_assigned(c.id,'teacher')
$$;
create function public.s360_teacher_info(org uuid) returns jsonb
language sql stable security invoker set search_path = '' as $$ select private.s360_teacher_info(org) $$;
-- Validate the actor, church, assignment and target again inside the same transaction.
create function private.s360_learning(org uuid, payload jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
 actor uuid := auth.uid();
 op text := payload->>'op';
 kind text := case when op in ('create','lesson','activity') then 'teacher' else 'student' end;
 cid uuid := (payload->>'classId')::uuid;
 lid uuid := (payload->>'lessonId')::uuid;
 aid uuid := (payload->>'activityId')::uuid;
 target uuid := (payload->>'id')::uuid;
 saved uuid;
 label text := btrim(payload->>'title');
 pub timestamptz := case when payload->>'publish'='yes' then now() end;
 day date := (payload->>'date')::date;
 today date := (now() at time zone 'Africa/Lagos')::date;
 deadline date := day + (7 - extract(isodow from day)::int);
 options text[];
 key_index integer := (payload->>'correct')::int;
 answer integer := (payload->>'choice')::int;
 total_count int;
 right_count int;
begin
 if actor is null or not exists (select 1 from public.s360_memberships m
    where m.organization_id=org and m.user_id=actor and m.active and m.role=kind)
 then raise exception 'Access unavailable'; end if;

 if op='create' then
   insert into public.s360_classes(organization_id,name,created_by)
   values(org,btrim(payload->>'name'),actor) returning id into saved;
   insert into public.s360_teacher_classes(class_id,teacher_id) values(saved,actor);
   return saved;
 elsif op='join' then
   select c.id into saved from public.s360_classes c
   where c.organization_id=org and c.join_code=upper(btrim(payload->>'code'));
   if saved is null then raise exception 'Class unavailable'; end if;
   insert into public.s360_student_classes(class_id,student_id) values(saved,actor) on conflict do nothing;
   return saved;
 elsif op='lesson' then
   if not exists(select 1 from public.s360_classes c where c.id=cid and c.organization_id=org
     and private.s360_assigned(c.id,'teacher')) or length(payload->>'passage')>180
     then raise exception 'Class unavailable'; end if;
   if target is null then
     insert into public.s360_lessons(class_id,title,bible_passage,body,lesson_date,published_at,created_by)
     values(cid,label,nullif(btrim(payload->>'passage'),''),btrim(payload->>'body'),day,pub,actor) returning id into saved;
   else
     update public.s360_lessons set title=label,bible_passage=nullif(btrim(payload->>'passage'),''),
       body=btrim(payload->>'body'),lesson_date=day,published_at=pub
     where id=target and class_id=cid and created_by=actor and published_at is null returning id into saved;
   end if;
 elsif op='activity' then
   if not exists(select 1 from public.s360_lessons l join public.s360_classes c on c.id=l.class_id
     where l.id=lid and c.organization_id=org and private.s360_assigned(c.id,'teacher')
       and (pub is null or l.published_at<=now()))
   then raise exception 'Lesson unavailable'; end if;
   options := array(select btrim(value) from jsonb_array_elements_text(payload->'choices'));
   if cardinality(options) not between 2 and 4 or key_index is null or key_index<0 or key_index>=cardinality(options)
     or exists (select from unnest(options) v where v is null or length(v) not between 1 and 240)
     or (select count(distinct lower(v)) from unnest(options) v)<>cardinality(options)
     or (pub is not null and deadline<today)
   then raise exception 'Invalid question'; end if;
   if target is null then
     insert into public.s360_activities(lesson_id,title,instructions,available_on,closes_on,choices,published_at,created_by)
     values(lid,label,btrim(payload->>'question'),day,deadline,options,pub,actor) returning id into saved;
   else
     update public.s360_activities set title=label,instructions=btrim(payload->>'question'),available_on=day,
       closes_on=deadline,choices=options,published_at=pub
     where id=target and lesson_id=lid and created_by=actor and published_at is null returning id into saved;
   end if;
   if saved is not null then
     insert into private.s360_keys(activity_id,correct) values(saved,key_index)
       on conflict(activity_id) do update set correct=excluded.correct;
   end if;
 elsif op='submit' then
   insert into public.s360_activity_submissions(activity_id,student_id,response,is_correct)
   select a.id,actor,a.choices[answer+1],answer=k.correct
   from public.s360_activities a join private.s360_keys k on k.activity_id=a.id
   join public.s360_lessons l on l.id=a.lesson_id join public.s360_classes c on c.id=l.class_id
   where a.id=aid and c.organization_id=org and private.s360_assigned(c.id,'student')
     and a.published_at<=now() and l.published_at<=now() and a.available_on<=today
     and (a.closes_on is null or a.closes_on>=today) and answer between 0 and cardinality(a.choices)-1
   returning activity_id into saved;
 elsif op='practice' then
   -- Only completed questions can be practised. A stale question set must be refreshed.
   select count(*),count(*) filter(where (payload->'answers'->>a.id::text)::int=k.correct)
   into total_count,right_count
   from public.s360_activities a join private.s360_keys k on k.activity_id=a.id
   join public.s360_activity_submissions s on s.activity_id=a.id and s.student_id=actor
   join public.s360_lessons l on l.id=a.lesson_id join public.s360_classes c on c.id=l.class_id
   where l.id=lid and c.organization_id=org and private.s360_assigned(c.id,'student')
     and l.published_at<=now() and a.published_at<=now() and a.available_on<=today
   having bool_and(coalesce((payload->'answers'->>a.id::text)::int between 0 and cardinality(a.choices)-1,false));
   if total_count is null or total_count=0 or total_count<>(select count(*) from jsonb_object_keys(payload->'answers'))
   then raise exception 'Practice unavailable'; end if;
   insert into public.s360_practice_results(lesson_id,student_id,score,total)
     values(lid,actor,right_count,total_count) returning id into saved;
 end if;
 if saved is null then raise exception 'Item unavailable'; end if;
 return saved;
end;
$$;

create function public.s360_learning(org uuid,payload jsonb) returns uuid
language sql security invoker set search_path = '' as $$ select private.s360_learning(org,payload) $$;
revoke all on function public.s360_learning(uuid,jsonb),private.s360_learning(uuid,jsonb),
 public.s360_teacher_info(uuid),private.s360_teacher_info(uuid) from public, anon;
grant execute on function public.s360_learning(uuid,jsonb),private.s360_learning(uuid,jsonb),
 public.s360_teacher_info(uuid),private.s360_teacher_info(uuid) to authenticated;
notify pgrst,'reload schema';
