-- Run as the SQL editor owner. All identities, churches and results roll back.
begin;
do $test$
declare
 org uuid:=gen_random_uuid(); other_org uuid:=gen_random_uuid();
 teacher uuid:=gen_random_uuid(); other_teacher uuid:=gen_random_uuid();
 student uuid:=gen_random_uuid(); peer uuid:=gen_random_uuid(); stranger uuid:=gen_random_uuid();
 cid uuid; lid uuid; aid uuid; code text; l jsonb; a jsonb; quiz jsonb;
 today date:=(now() at time zone 'Africa/Lagos')::date;
begin
 insert into auth.users(id) values(teacher),(other_teacher),(student),(peer),(stranger);
 insert into public.s360_organizations(id,name,is_demo) values(org,'Test church A',true),(other_org,'Test church B',true);
 insert into public.s360_memberships(organization_id,user_id,role) values
   (org,teacher,'teacher'),(org,other_teacher,'teacher'),(org,student,'student'),(org,peer,'student'),(other_org,stranger,'student');
 if has_function_privilege('anon','public.s360_learning(uuid,jsonb)','execute')
  or has_column_privilege('authenticated','public.s360_classes','join_code','select')
  or has_table_privilege('authenticated','private.s360_keys','select')
  or has_table_privilege('authenticated','public.s360_activity_submissions','update')
 then raise exception 'Unexpected direct access'; end if;
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',teacher::text,true);
 begin
   perform public.s360_learning(other_org,'{"op":"create","name":"Wrong church"}');
   raise exception 'Cross-tenant creation permitted';
 exception when raise_exception then if sqlerrm<>'Access unavailable' then raise; end if; end;
 cid:=public.s360_learning(org,'{"op":"create","name":"Class A"}');
 code:=public.s360_teacher_info(org)->0->>'code';
 if code is null or not exists(select from public.s360_classes where id=cid) then raise exception 'Assignment'; end if;
 l:=jsonb_build_object('op','lesson','classId',cid,'title','First draft','body','Text','date',today,'publish','no');
 lid:=public.s360_learning(org,l);
 l:=l||jsonb_build_object('id',lid,'title','Edited lesson','publish','yes');
 perform set_config('request.jwt.claim.sub',other_teacher::text,true);
 if exists(select from public.s360_lessons where id=lid) then raise exception 'Other teacher saw draft'; end if;
 begin
   perform public.s360_learning(org,l);
   raise exception 'Unassigned edit';
 exception when raise_exception then if sqlerrm<>'Class unavailable' then raise; end if; end;
 perform set_config('request.jwt.claim.sub',stranger::text,true);
 begin
   perform public.s360_learning(other_org,jsonb_build_object('op','join','code',code));
   raise exception 'Wrong church joined';
 exception when raise_exception then if sqlerrm<>'Class unavailable' then raise; end if; end;
 perform set_config('request.jwt.claim.sub',student::text,true);
 perform public.s360_learning(org,jsonb_build_object('op','join','code',lower(code)));
 perform public.s360_learning(org,jsonb_build_object('op','join','code',code));
 if exists(select from public.s360_lessons where id=lid) or public.s360_teacher_info(org)<>'[]'::jsonb then raise exception 'Student saw draft or codes'; end if;
 perform set_config('request.jwt.claim.sub',teacher::text,true);
 perform public.s360_learning(org,l);
 a:=jsonb_build_object('op','activity','lessonId',lid,'date',today,'title','Question','question','Choose A','choices',array['A','B'],'correct',0,'publish','no');
 aid:=public.s360_learning(org,a);
 perform set_config('request.jwt.claim.sub',student::text,true);
 if not exists(select from public.s360_lessons where id=lid and title='Edited lesson') or exists(select from public.s360_activities where id=aid) then raise exception 'Lesson or draft visibility'; end if;
 perform set_config('request.jwt.claim.sub',teacher::text,true);
 perform public.s360_learning(org,a||jsonb_build_object('id',aid,'publish','yes'));
 begin
   perform public.s360_learning(org,a||jsonb_build_object('id',aid,'correct',1));
   raise exception 'Published edit';
 exception when raise_exception then if sqlerrm<>'Item unavailable' then raise; end if; end;
 perform public.s360_learning(org,a||jsonb_build_object('publish','yes','date',today+1));
 perform set_config('request.jwt.claim.sub',peer::text,true);
 if exists(select from public.s360_lessons where id=lid) or exists(select from public.s360_activities where id=aid)
 then raise exception 'Unassigned student saw content'; end if;
 begin
   perform public.s360_learning(org,jsonb_build_object('op','submit','activityId',aid,'choice',1));
   raise exception 'Unassigned student submitted';
 exception when raise_exception then if sqlerrm<>'Item unavailable' then raise; end if; end;
 reset role;
 update public.s360_activities set available_on=today-9,closes_on=today-7 where id=aid;
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',student::text,true);
 begin
   perform public.s360_learning(org,jsonb_build_object('op','submit','activityId',aid,'choice',0));
   raise exception 'Expired submission';
 exception when raise_exception then if sqlerrm<>'Item unavailable' then raise; end if; end;
 reset role;
 update public.s360_activities set available_on=today,closes_on=today+(7-extract(isodow from today)::int) where id=aid;
 set local role authenticated;
 if (select count(*) from public.s360_activities where lesson_id=lid)<>1 then raise exception 'Future availability'; end if;
 perform public.s360_learning(org,jsonb_build_object('op','submit','activityId',aid,'choice',0));
 begin
   perform public.s360_learning(org,jsonb_build_object('op','submit','activityId',aid,'choice',1));
   raise exception 'Duplicate accepted';
 exception when unique_violation then null; end;
 if not exists(select from public.s360_activity_submissions where activity_id=aid and is_correct) then raise exception 'Score'; end if;
 quiz:=jsonb_build_object('op','practice','lessonId',lid);
 perform public.s360_learning(org,quiz||jsonb_build_object('answers',jsonb_build_object(aid::text,'1')));
 perform public.s360_learning(org,quiz||jsonb_build_object('answers',jsonb_build_object(aid::text,'0')));
 begin
   perform public.s360_learning(org,quiz||jsonb_build_object('answers','{}'::jsonb));
   raise exception 'Stale practice accepted';
 exception when raise_exception then if sqlerrm<>'Practice unavailable' then raise; end if; end;
 if (select count(distinct score) from public.s360_practice_results where lesson_id=lid)<>2 then raise exception 'History'; end if;
 perform set_config('request.jwt.claim.sub',peer::text,true);
 perform public.s360_learning(org,jsonb_build_object('op','join','code',code));
 if exists(select from public.s360_activity_submissions where activity_id=aid)
   or exists(select from public.s360_practice_results where lesson_id=lid) then raise exception 'Peer saw private data'; end if;
 perform set_config('request.jwt.claim.sub',stranger::text,true);
 if exists(select from public.s360_lessons where id=lid) or exists(select from public.s360_activity_submissions where activity_id=aid) then raise exception 'Leaked answer'; end if;
 perform set_config('request.jwt.claim.sub',teacher::text,true);
 if exists(select from public.s360_practice_results where lesson_id=lid) then raise exception 'Practice leak'; end if;
 reset role;
 update public.s360_memberships set active=false where user_id=student;
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',student::text,true);
 if exists(select from public.s360_lessons where id=lid) or exists(select from public.s360_activity_submissions where activity_id=aid) then raise exception 'Revoked access'; end if;
 reset role;
end;
$test$;
select 'learning checks passed' as result;
rollback;
