-- DEVELOPMENT DRAFT. Apply only after 202612270001_learning_workspaces.sql,
-- and only after a security review and tests against a disposable project.
-- Prevent ordinary clients from bypassing optimistic concurrency control.
revoke insert, update, delete on public.learning_workspaces from authenticated, anon;
drop policy if exists "Users read their own workspace" on public.learning_workspaces;
create policy "Permanent users read their own workspace" on public.learning_workspaces
  for select to authenticated
  using ((select auth.uid()) = user_id and coalesce((select auth.jwt()) ->> 'is_anonymous', 'false') = 'false');

-- The function is intentionally the sole authenticated write path. It derives
-- the owner from the verified JWT, never from a caller-provided user ID.
create function public.compare_and_set_learning_workspace(expected_user uuid, expected_revision bigint, document jsonb)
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
