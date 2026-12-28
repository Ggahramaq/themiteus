-- Foundation only: apply after testing against a configured Supabase project.
-- Access remains limited to authenticated owners; service-role keys bypass RLS.
create table public.learning_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  revision bigint not null default 0 check (revision >= 0),
  data jsonb not null check (jsonb_typeof(data) = 'object')
    check (octet_length(data::text) <= 1048576),
  updated_at timestamptz not null default now()
);

alter table public.learning_workspaces enable row level security;
revoke all on public.learning_workspaces from public, anon, authenticated;
grant select, insert, update, delete on public.learning_workspaces to authenticated;

create policy "Users read their own workspace" on public.learning_workspaces
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users create their own workspace" on public.learning_workspaces
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users update their own workspace" on public.learning_workspaces
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Users delete their own workspace" on public.learning_workspaces
  for delete to authenticated using ((select auth.uid()) = user_id);

-- The server, never the client, advances the revision on each successful write.
-- A future sync client must use UPDATE ... WHERE revision = expected_revision and
-- treat an empty result as a conflict; blind upserts can overwrite another device.
create function public.advance_learning_workspace_revision() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.revision := 0;
  else
    new.revision := old.revision + 1;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger learning_workspace_revision
before insert or update on public.learning_workspaces
for each row execute function public.advance_learning_workspace_revision();
