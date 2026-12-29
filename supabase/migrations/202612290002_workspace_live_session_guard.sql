-- UNAPPLIED REVIEW DRAFT. Requires the first two workspace migrations.
-- Verify that themiteus_private is not an exposed API schema before applying.
-- OAuth AMR is not provider-specific. Disable all other providers, email/OTP,
-- password and manual identity linking in Supabase; review linked identities.
-- Supabase session inactivity/time-box settings may only be enforced at refresh.
create schema themiteus_private;
revoke all on schema themiteus_private from public, anon, authenticated;
-- RLS executes as the caller: authenticated needs USAGE and EXECUTE on this
-- boolean-only helper, but cannot access its underlying auth tables.
grant usage on schema themiteus_private to authenticated;

create function themiteus_private.workspace_session_allowed() returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare
  uid uuid := auth.uid();
  claims jsonb := auth.jwt();
  sid_text text := claims ->> 'session_id';
  expiry text := claims ->> 'exp';
  sid uuid;
begin
  if uid is null or auth.role() is distinct from 'authenticated'
     or coalesce(claims ->> 'is_anonymous', 'false') <> 'false'
     or not (coalesce(claims -> 'amr', '[]'::jsonb) @> '[{"method":"oauth"}]'::jsonb)
     or expiry is null or expiry !~ '^[0-9]{1,12}$'
     or sid_text is null or sid_text !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then
    return false;
  end if;
  if expiry::numeric <= extract(epoch from statement_timestamp()) then return false; end if;
  sid := sid_text::uuid;
  return exists (
    select 1 from auth.users u
    join auth.sessions s on s.user_id = u.id and s.id = sid
    join auth.identities i on i.user_id = u.id and i.provider = 'google'
    where u.id = uid and u.email_confirmed_at is not null and u.email is not null
      and (u.banned_until is null or u.banned_until <= statement_timestamp())
      and (s.not_after is null or s.not_after > statement_timestamp())
      and i.identity_data ->> 'email_verified' = 'true'
      and lower(trim(i.identity_data ->> 'email')) = lower(trim(u.email))
      and (select count(*) from auth.identities all_ids where all_ids.user_id = u.id) = 1
  );
end;
$$;
revoke all on function themiteus_private.workspace_session_allowed() from public, anon, authenticated;
grant execute on function themiteus_private.workspace_session_allowed() to authenticated;

create policy "Workspace requires a live eligible session" on public.learning_workspaces
  as restrictive for select to authenticated
  using ((select themiteus_private.workspace_session_allowed()));

-- Replaces the existing API entry point, preserving the CAS response contract.
-- Authorization precedes document validation, conflict responses and writes.
create or replace function public.compare_and_set_learning_workspace(expected_user uuid, expected_revision bigint, document jsonb)
returns table (written boolean, revision bigint)
language plpgsql security definer set search_path = '' as $$
declare owner_id uuid := auth.uid(); saved_revision bigint;
begin
  if owner_id is null or expected_user is null or owner_id <> expected_user
     or not themiteus_private.workspace_session_allowed() then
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

-- Invoker trigger protects other authenticated write paths if grants change.
create function themiteus_private.guard_workspace_session_write() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.role() = 'authenticated' and
     (new.user_id is distinct from auth.uid() or not themiteus_private.workspace_session_allowed()) then
    raise exception 'Live eligible session required' using errcode = '42501';
  end if;
  return new;
end;
$$;
revoke all on function themiteus_private.guard_workspace_session_write() from public, anon, authenticated;
create trigger guard_workspace_session_write before insert or update on public.learning_workspaces
for each row execute function themiteus_private.guard_workspace_session_write();
