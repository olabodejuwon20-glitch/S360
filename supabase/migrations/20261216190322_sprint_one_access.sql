create table public.s360_organizations (
 id uuid primary key default gen_random_uuid(),
 name text not null check (char_length(name) between 1 and 120),
 is_demo boolean not null default false
);
create table public.s360_memberships (
 organization_id uuid not null references public.s360_organizations(id),
 user_id uuid not null references auth.users(id) on delete cascade,
 role text not null check (role in ('student','teacher','parent')),
 active boolean not null default true,
 primary key (organization_id,user_id,role)
);
alter table public.s360_organizations enable row level security;
alter table public.s360_memberships enable row level security;
revoke all on public.s360_organizations, public.s360_memberships from public, anon, authenticated;
grant select on public.s360_organizations, public.s360_memberships to authenticated;
grant all on public.s360_organizations, public.s360_memberships to service_role;
create policy own_active_memberships on public.s360_memberships for select to authenticated
 using (user_id = (select auth.uid()) and active);
create policy joined_organizations on public.s360_organizations for select to authenticated
 using (exists (select 1 from public.s360_memberships m where m.organization_id = id and m.user_id = (select auth.uid()) and m.active));
create index s360_memberships_user on public.s360_memberships(user_id) where active;
