-- DEVELOPMENT-ONLY test. Replace both UUID placeholders with two different,
-- already existing TEST account IDs with NO workspace rows. Never use production.
-- Both accounts must have a live Google-only session. Run as an administrative
-- SQL editor role after applying the workspace migrations and guard to
-- a disposable development project. All test writes are rolled back.
begin;
select set_config('app.test_user_a', 'REPLACE-WITH-TEST-USER-A-UUID', true);
select set_config('app.test_user_b', 'REPLACE-WITH-TEST-USER-B-UUID', true);
do $$
declare a uuid := current_setting('app.test_user_a')::uuid; b uuid := current_setting('app.test_user_b')::uuid; sa uuid; sb uuid;
begin
  if a = b or not exists (select 1 from auth.users where id=a) or not exists (select 1 from auth.users where id=b) then raise exception 'Two distinct existing test users are required'; end if;
  if exists (select 1 from public.learning_workspaces where user_id in (a,b)) then raise exception 'Test users must not already have workspace rows'; end if;
  select id into sa from auth.sessions where user_id=a and (not_after is null or not_after > now()) order by created_at desc limit 1;
  select id into sb from auth.sessions where user_id=b and (not_after is null or not_after > now()) order by created_at desc limit 1;
  if sa is null or sb is null then raise exception 'Both test accounts must sign in first'; end if;
  perform set_config('app.test_session_a',sa::text,true); perform set_config('app.test_session_b',sb::text,true);
end $$;
set local role authenticated;
do $$
declare
  a uuid := current_setting('app.test_user_a')::uuid;
  b uuid := current_setting('app.test_user_b')::uuid;
  doc jsonb := '{"schemaVersion":1,"workspace":{},"insights":{},"preferences":{},"tester":{}}'::jsonb;
  ok boolean; v bigint; n integer;
begin
  perform set_config('request.jwt.claims', json_build_object('sub',a,'session_id',current_setting('app.test_session_a'),'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text, true);
  select written, revision into ok,v from public.compare_and_set_learning_workspace(a,-1,doc);
  if ok is distinct from true or v <> 0 then raise exception 'User A initial CAS failed'; end if;
  select written, revision into ok,v from public.compare_and_set_learning_workspace(a,-1,doc);
  if ok is distinct from false then raise exception 'Duplicate initial write was accepted'; end if;
  select written, revision into ok,v from public.compare_and_set_learning_workspace(a,0,doc);
  if ok is distinct from true or v <> 1 then raise exception 'Valid revision was rejected'; end if;
  select written, revision into ok,v from public.compare_and_set_learning_workspace(a,0,doc);
  if ok is distinct from false then raise exception 'Stale update was accepted'; end if;
  begin
    perform public.compare_and_set_learning_workspace(b,-1,doc);
    raise exception 'Wrong-account write was accepted';
  exception when insufficient_privilege then null; end;
  perform set_config('request.jwt.claims', json_build_object('sub',b,'session_id',current_setting('app.test_session_b'),'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text, true);
  select count(*) into n from public.learning_workspaces where user_id=a;
  if n <> 0 then raise exception 'User B could read user A data'; end if;
  select written, revision into ok,v from public.compare_and_set_learning_workspace(b,-1,doc);
  if ok is distinct from true or v <> 0 then raise exception 'User B initial CAS failed'; end if;
  perform set_config('request.jwt.claims', json_build_object('sub',a,'session_id',current_setting('app.test_session_a'),'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text, true);
  select count(*) into n from public.learning_workspaces where user_id=b;
  if n <> 0 then raise exception 'User A could read user B data'; end if;
  begin
    update public.learning_workspaces set data=doc where user_id=a;
    raise exception 'Direct update was accepted';
  exception when insufficient_privilege then null; end;
  perform set_config('request.jwt.claims', json_build_object('sub',a,'session_id',current_setting('app.test_session_a'),'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',true)::text, true);
  select count(*) into n from public.learning_workspaces;
  if n <> 0 then raise exception 'Anonymous session could read workspace'; end if;
  begin
    perform public.compare_and_set_learning_workspace(a,1,doc);
    raise exception 'Anonymous session could write workspace';
  exception when insufficient_privilege then null; end;
  raise notice 'Development workspace isolation and CAS checks passed';
end $$;
reset role;
set local role anon;
do $$
begin
  begin
    perform 1 from public.learning_workspaces limit 1;
    raise exception 'Unauthenticated role could read workspace';
  exception when insufficient_privilege then null; end;
  begin
    perform public.compare_and_set_learning_workspace(current_setting('app.test_user_a')::uuid, -1, '{"schemaVersion":1,"workspace":{},"insights":{},"preferences":{},"tester":{}}'::jsonb);
    raise exception 'Unauthenticated role could call workspace write';
  exception when insufficient_privilege then null; end;
end $$;
rollback;
