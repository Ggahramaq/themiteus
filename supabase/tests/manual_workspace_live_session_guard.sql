-- DISPOSABLE DEVELOPMENT PROJECT ONLY. Review before running. The test user
-- must be a verified Google-only account with an active session and no workspace.
-- Replace the UUID below. All writes and the session deletion are rolled back.
begin;
select set_config('app.test_user_a', 'REPLACE-WITH-TEST-USER-A-UUID', true);
do $$
declare a uuid := current_setting('app.test_user_a')::uuid; sid uuid;
begin
  if exists (select 1 from public.learning_workspaces where user_id=a) then
    raise exception 'Use a test account without a workspace';
  end if;
  select id into sid from auth.sessions where user_id=a and (not_after is null or not_after > now()) order by created_at desc limit 1;
  if sid is null then raise exception 'Sign in with the disposable test account first'; end if;
  perform set_config('app.test_session_a',sid::text,true);
end $$;
set local role authenticated;
do $$
declare a uuid := current_setting('app.test_user_a')::uuid;
  s text := current_setting('app.test_session_a'); ok boolean; n integer;
  doc jsonb := '{"schemaVersion":1,"workspace":{},"insights":{},"preferences":{},"tester":{}}'::jsonb;
begin
  perform set_config('request.jwt.claims',json_build_object('sub',a,'session_id',s,'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text,true);
  if not themiteus_private.workspace_session_allowed() then raise exception 'Test account is not eligible'; end if;
  select written into ok from public.compare_and_set_learning_workspace(a,-1,doc);
  if ok is distinct from true then raise exception 'Eligible write rejected'; end if;
  select count(*) into n from public.learning_workspaces where user_id=a;
  if n <> 1 then raise exception 'Eligible read rejected'; end if;
  perform set_config('request.jwt.claims',json_build_object('sub',a,'session_id',s,'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','password')),'role','authenticated','is_anonymous',false)::text,true);
  begin perform public.compare_and_set_learning_workspace(a,99,doc); raise exception 'Password session accepted'; exception when insufficient_privilege then null; end;
  perform set_config('request.jwt.claims',json_build_object('sub',a,'session_id',s,'exp',extract(epoch from now())::bigint-1,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text,true);
  begin perform public.compare_and_set_learning_workspace(a,99,doc); raise exception 'Expired token accepted'; exception when insufficient_privilege then null; end;
  perform set_config('request.jwt.claims',json_build_object('sub',a,'session_id',s,'exp',extract(epoch from now())::bigint+3600,'amr',json_build_array(json_build_object('method','oauth')),'role','authenticated','is_anonymous',false)::text,true);
end $$;
reset role;
update auth.sessions set not_after=now()-interval '1 second' where id=current_setting('app.test_session_a')::uuid;
set local role authenticated;
do $$
declare a uuid := current_setting('app.test_user_a')::uuid;
  doc jsonb := '{"schemaVersion":1,"workspace":{},"insights":{},"preferences":{},"tester":{}}'::jsonb;
begin
  if themiteus_private.workspace_session_allowed() then raise exception 'Expired session allowed'; end if;
  begin perform public.compare_and_set_learning_workspace(a,999,doc); raise exception 'Expired session received conflict'; exception when insufficient_privilege then null; end;
end $$;
reset role;
-- This deletion and any cascades are rolled back; never use a real student account.
delete from auth.sessions where id=current_setting('app.test_session_a')::uuid;
set local role authenticated;
do $$
declare a uuid := current_setting('app.test_user_a')::uuid; n integer;
  doc jsonb := '{"schemaVersion":1,"workspace":{},"insights":{},"preferences":{},"tester":{}}'::jsonb;
begin
  select count(*) into n from public.learning_workspaces where user_id=a;
  if n <> 0 then raise exception 'Revoked session could read workspace'; end if;
  begin
    perform public.compare_and_set_learning_workspace(a,0,doc);
    raise exception 'Revoked session could write workspace';
  exception when insufficient_privilege then null; end;
  begin
    perform public.compare_and_set_learning_workspace(a,999,doc);
    raise exception 'Revoked session received a conflict response';
  exception when insufficient_privilege then null; end;
  raise notice 'Live session guard passed; transaction will roll back';
end $$;
reset role;
rollback;
