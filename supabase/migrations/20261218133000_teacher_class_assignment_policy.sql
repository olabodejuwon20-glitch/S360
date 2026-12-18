-- Forward repair: avoid RLS recursion when a teacher assigns themselves
-- to the class they just created. The helper is private and only returns
-- whether the current authenticated user created the supplied class.
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to authenticated;

create or replace function private.s360_current_user_created_class(target_class_id uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.s360_classes c
    where c.id = target_class_id
      and c.created_by = (select auth.uid())
  );
$$;

revoke all on function private.s360_current_user_created_class(uuid) from public, anon;
grant execute on function private.s360_current_user_created_class(uuid) to authenticated;

drop policy if exists teacher_class_create on public.s360_teacher_classes;
create policy teacher_class_create
on public.s360_teacher_classes
for insert
to authenticated
with check (
  teacher_id = (select auth.uid())
  and (select private.s360_current_user_created_class(class_id))
);
