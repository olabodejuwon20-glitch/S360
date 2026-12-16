begin;
create extension if not exists pgtap with schema extensions;
set local search_path = extensions, public, pg_catalog;
select plan(14);

select ok(not has_schema_privilege('anon', 's360_api', 'usage'), 'anonymous schema access denied');
select ok(not has_schema_privilege('authenticated', 's360_api', 'usage'), 'authenticated schema access denied');
select ok(not has_schema_privilege('anon', 's360_api', 'create'), 'anonymous schema creation denied');
select ok(not has_schema_privilege('authenticated', 's360_api', 'create'), 'authenticated schema creation denied');
select is((select count(*) from pg_class where relnamespace = 's360_api'::regnamespace), 0::bigint, 'zero application relations');
select is((select count(*) from pg_proc where pronamespace = 's360_api'::regnamespace), 0::bigint, 'zero application routines');

-- Test RLS independently of the outer schema privilege denial. All changes roll back.
create schema s360_policy_test;
create table s360_policy_test.probe (id integer primary key);
insert into s360_policy_test.probe values (1);
alter table s360_policy_test.probe enable row level security;
grant usage on schema s360_policy_test to anon, authenticated;
grant select, insert, update, delete on s360_policy_test.probe to anon, authenticated;

set local role anon;
select is((select count(*) from s360_policy_test.probe), 0::bigint, 'anonymous read denied');
select throws_ok('insert into s360_policy_test.probe values (2)', '42501', null, 'anonymous insert denied');
select is_empty('update s360_policy_test.probe set id=3 returning id', 'anonymous update denied');
select is_empty('delete from s360_policy_test.probe returning id', 'anonymous delete denied');
reset role;
set local role authenticated;
select is((select count(*) from s360_policy_test.probe), 0::bigint, 'authenticated read denied');
select throws_ok('insert into s360_policy_test.probe values (2)', '42501', null, 'authenticated insert denied');
select is_empty('update s360_policy_test.probe set id=3 returning id', 'authenticated update denied');
select is_empty('delete from s360_policy_test.probe returning id', 'authenticated delete denied');
reset role;
select * from finish();
rollback;
