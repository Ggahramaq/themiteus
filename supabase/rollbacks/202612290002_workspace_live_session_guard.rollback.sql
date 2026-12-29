-- REVIEW ONLY: rollback removes live-session security. Never run automatically.
-- Take an approved backup; disable account access first.
begin;
create or replace function public.compare_and_set_learning_workspace(expected_user uuid, expected_revision bigint, document jsonb)
returns table (written boolean, revision bigint)
language plpgsql security definer set search_path = '' as $$
declare
  owner_id uuid := auth.uid();
  saved_revision bigint;
begin
  if owner_id is null or expected_user is null or owner_id <> expected_user or coalesce(auth.jwt() ->> 'is_anonymous', 'false') <> 'false' then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if expected_revision is null or expected_revision < -1 or document is null
     or jsonb_typeof(document) <> 'object'
     or document -> 'schemaVersion' is distinct from '1'::jsonb
     or jsonb_typeof(document -> 'workspace') is distinct from 'object'
     or jsonb_typeof(document -> 'insights') is distinct from 'object'
     or jsonb_typeof(document -> 'preferences') is distinct from 'object'
     or jsonb_typeof(document -> 'tester') is distinct from 'object'
     or octet_length(document::text) > 1048576 then
    raise exception 'Invalid document' using errcode = '22023';
  end if;
  if expected_revision = -1 then
    insert into public.learning_workspaces (user_id, data)
      values (owner_id, document) on conflict (user_id) do nothing
      returning learning_workspaces.revision into saved_revision;
  else
    update public.learning_workspaces as w set data = document
      where w.user_id = owner_id and w.revision = expected_revision
      returning w.revision into saved_revision;
  end if;
  return query select saved_revision is not null, saved_revision;
end;
$$;
revoke all on function public.compare_and_set_learning_workspace(uuid, bigint, jsonb) from public, anon, authenticated;
grant execute on function public.compare_and_set_learning_workspace(uuid, bigint, jsonb) to authenticated;

drop trigger guard_workspace_session_write on public.learning_workspaces;
drop policy "Workspace requires a live eligible session" on public.learning_workspaces;
drop function themiteus_private.guard_workspace_session_write();
drop function themiteus_private.workspace_session_allowed();
drop schema themiteus_private;
commit;
