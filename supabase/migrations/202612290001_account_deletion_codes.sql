-- Reviewed development migration. Do not apply automatically.
-- Codes are HMACs generated with a server-only key; plaintext never enters the database.
create table public.account_deletion_challenges (
  user_id uuid primary key references auth.users(id) on delete cascade,
  challenge_id uuid,
  session_id uuid,
  email_hash text,
  code_hash text,
  state text not null default 'empty' check (state in ('empty','pending','sent','failed','consumed','locked','expired')),
  expires_at timestamptz,
  last_requested_at timestamptz,
  window_started_at timestamptz,
  requests_in_window integer not null default 0 check (requests_in_window between 0 and 5),
  attempts integer not null default 0 check (attempts between 0 and 5)
);
alter table public.account_deletion_challenges enable row level security;
revoke all on table public.account_deletion_challenges from public, anon, authenticated, service_role;

-- All operations are restricted to service_role. The application authenticates
-- the user and derives p_user_id, p_session_id and the recipient server-side.
create function public.reserve_account_deletion_challenge(p_user_id uuid, p_challenge_id uuid, p_session_id uuid, p_email_hash text, p_code_hash text)
returns table(status text, retry_after integer)
language plpgsql security definer set search_path = '' as $$
declare r public.account_deletion_challenges%rowtype; t timestamptz := clock_timestamp();
begin
  if p_user_id is null or p_challenge_id is null or p_session_id is null or p_email_hash !~ '^[0-9a-f]{64}$' or p_code_hash !~ '^[0-9a-f]{64}$' or p_email_hash is null or p_code_hash is null then
    raise exception 'Invalid challenge' using errcode='22023';
  end if;
  insert into public.account_deletion_challenges(user_id) values(p_user_id) on conflict(user_id) do nothing;
  select * into r from public.account_deletion_challenges where user_id=p_user_id for update;
  if r.last_requested_at is not null and r.last_requested_at > t - interval '60 seconds' then
    return query select 'limited'::text, greatest(1,ceil(extract(epoch from r.last_requested_at + interval '60 seconds' - t))::integer); return;
  end if;
  if r.window_started_at is not null and r.window_started_at > t - interval '1 hour' and r.requests_in_window >= 5 then
    return query select 'limited'::text, greatest(1,ceil(extract(epoch from r.window_started_at + interval '1 hour' - t))::integer); return;
  end if;
  update public.account_deletion_challenges set challenge_id=p_challenge_id,session_id=p_session_id,email_hash=p_email_hash,code_hash=p_code_hash,state='pending',expires_at=t+interval '5 minutes',last_requested_at=t,window_started_at=case when r.window_started_at is null or r.window_started_at <= t-interval '1 hour' then t else r.window_started_at end,requests_in_window=case when r.window_started_at is null or r.window_started_at <= t-interval '1 hour' then 1 else r.requests_in_window+1 end,attempts=0 where user_id=p_user_id;
  return query select 'reserved'::text,60;
end; $$;

create function public.finish_account_deletion_delivery(p_user_id uuid, p_challenge_id uuid, p_delivered boolean)
returns boolean language plpgsql security definer set search_path = '' as $$
declare result_state text; t timestamptz := clock_timestamp();
begin
  if p_user_id is null or p_challenge_id is null or p_delivered is null then raise exception 'Invalid delivery' using errcode='22023'; end if;
  update public.account_deletion_challenges set state=case when p_delivered and expires_at>t then 'sent' else 'failed' end,code_hash=case when p_delivered and expires_at>t then code_hash else null end where user_id=p_user_id and challenge_id=p_challenge_id and state='pending' returning state into result_state;
  return coalesce(result_state='sent',false);
end; $$;

-- A row lock serializes guesses and consumes a correct code exactly once.
create function public.consume_account_deletion_challenge(p_user_id uuid, p_challenge_id uuid, p_session_id uuid, p_email_hash text, p_code_hash text)
returns text language plpgsql security definer set search_path = '' as $$
declare r public.account_deletion_challenges%rowtype;
begin
  if p_user_id is null or p_challenge_id is null or p_session_id is null or p_email_hash is null or p_code_hash is null or p_email_hash !~ '^[0-9a-f]{64}$' or p_code_hash !~ '^[0-9a-f]{64}$' then return 'invalid'; end if;
  select * into r from public.account_deletion_challenges where user_id=p_user_id for update;
  if not found or r.challenge_id is distinct from p_challenge_id or r.session_id is distinct from p_session_id or r.email_hash is distinct from p_email_hash or r.state <> 'sent' then return 'invalid'; end if;
  if r.expires_at <= clock_timestamp() then update public.account_deletion_challenges set state='expired',code_hash=null where user_id=p_user_id; return 'expired'; end if;
  if r.code_hash is distinct from p_code_hash then
    update public.account_deletion_challenges set attempts=attempts+1,state=case when attempts+1>=5 then 'locked' else 'sent' end,code_hash=case when attempts+1>=5 then null else code_hash end where user_id=p_user_id;
    return case when r.attempts+1>=5 then 'locked' else 'invalid' end;
  end if;
  update public.account_deletion_challenges set state='consumed',code_hash=null where user_id=p_user_id;
  return 'consumed';
end; $$;

create function public.cancel_account_deletion_challenge(p_user_id uuid, p_challenge_id uuid, p_session_id uuid)
returns boolean language plpgsql security definer set search_path = '' as $$
declare updated integer;
begin
  if p_user_id is null or p_challenge_id is null or p_session_id is null then return false; end if;
  update public.account_deletion_challenges set state='failed',code_hash=null where user_id=p_user_id and challenge_id=p_challenge_id and session_id=p_session_id and state in ('pending','sent');
  get diagnostics updated = row_count; return updated=1;
end; $$;

revoke all on function public.reserve_account_deletion_challenge(uuid,uuid,uuid,text,text) from public,anon,authenticated,service_role;
revoke all on function public.finish_account_deletion_delivery(uuid,uuid,boolean) from public,anon,authenticated,service_role;
revoke all on function public.consume_account_deletion_challenge(uuid,uuid,uuid,text,text) from public,anon,authenticated,service_role;
revoke all on function public.cancel_account_deletion_challenge(uuid,uuid,uuid) from public,anon,authenticated,service_role;
grant execute on function public.reserve_account_deletion_challenge(uuid,uuid,uuid,text,text) to service_role;
grant execute on function public.finish_account_deletion_delivery(uuid,uuid,boolean) to service_role;
grant execute on function public.consume_account_deletion_challenge(uuid,uuid,uuid,text,text) to service_role;
grant execute on function public.cancel_account_deletion_challenge(uuid,uuid,uuid) to service_role;
