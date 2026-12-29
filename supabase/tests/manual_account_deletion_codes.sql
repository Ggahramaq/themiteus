-- DEV ONLY: replace this UUID with one DISPOSABLE development user's id.
-- Run the entire script in one SQL Editor execution. It rolls back all changes.
-- Do not use an account with a pending real deletion request.
begin;
do $$
declare
  u uuid := '83911f47-44ea-4ff1-8daf-8fc0c383651f';
  challenge uuid := 'aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa';
  session_id uuid := 'bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb';
  email_hash text := repeat('a',64);
  code_hash text := repeat('b',64);
  response text;
  retry integer;
  sig text;
  role_name text;
  permission text;
begin
  if u='00000000-0000-0000-0000-000000000000'::uuid or not exists(select 1 from auth.users where id=u) then raise exception 'Replace u with a disposable development user UUID'; end if;
  foreach role_name in array array['anon','authenticated'] loop
    foreach permission in array array['SELECT','INSERT','UPDATE','DELETE'] loop
      if has_table_privilege(role_name,'public.account_deletion_challenges',permission) then raise exception 'Client role has table access'; end if;
    end loop;
  end loop;
  foreach sig in array array['public.reserve_account_deletion_challenge(uuid,uuid,uuid,text,text)','public.finish_account_deletion_delivery(uuid,uuid,boolean)','public.consume_account_deletion_challenge(uuid,uuid,uuid,text,text)','public.cancel_account_deletion_challenge(uuid,uuid,uuid)'] loop
    if has_function_privilege('anon',sig,'execute') or has_function_privilege('authenticated',sig,'execute') or not has_function_privilege('service_role',sig,'execute') then raise exception 'Unexpected RPC grants'; end if;
  end loop;
  delete from public.account_deletion_challenges where user_id=u;
  select status,retry_after into response,retry from public.reserve_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash);
  if response<>'reserved' then raise exception 'Reservation failed'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'invalid' then raise exception 'Pending code accepted'; end if;
  if not public.finish_account_deletion_delivery(u,challenge,true) then raise exception 'Delivery activation failed'; end if;
  if public.consume_account_deletion_challenge(u,challenge,'cccccccc-cccc-4ccc-8ccc-cccccccccccc',email_hash,code_hash)<>'invalid' then raise exception 'Other session accepted'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,repeat('d',64),code_hash)<>'invalid' then raise exception 'Other email accepted'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,repeat('c',64))<>'invalid' then raise exception 'Incorrect code accepted'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'consumed' then raise exception 'Valid code rejected'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'invalid' then raise exception 'Replay accepted'; end if;
  select status,retry_after into response,retry from public.reserve_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash);
  if response<>'limited' or retry<1 then raise exception 'Request cooldown failed'; end if;
  update public.account_deletion_challenges set state='sent',code_hash=repeat('b',64),expires_at=clock_timestamp()-interval '1 second' where user_id=u;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'expired' then raise exception 'Expired code accepted'; end if;
  update public.account_deletion_challenges set state='sent',code_hash=repeat('b',64),expires_at=clock_timestamp()+interval '5 minutes',attempts=0 where user_id=u;
  for i in 1..4 loop if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,repeat('c',64))<>'invalid' then raise exception 'Incorrect attempt handling'; end if; end loop;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,repeat('c',64))<>'locked' then raise exception 'Attempt limit failed'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'invalid' then raise exception 'Locked code accepted'; end if;
  update public.account_deletion_challenges set last_requested_at=clock_timestamp()-interval '61 seconds',window_started_at=clock_timestamp()-interval '10 minutes',requests_in_window=5 where user_id=u;
  select status,retry_after into response,retry from public.reserve_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash);
  if response<>'limited' or retry<1 then raise exception 'Hourly limit failed'; end if;
  update public.account_deletion_challenges set state='pending',code_hash=repeat('b',64),expires_at=clock_timestamp()+interval '5 minutes' where user_id=u;
  if public.finish_account_deletion_delivery(u,challenge,false) then raise exception 'Failed delivery activated'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'invalid' then raise exception 'Failed delivery code accepted'; end if;
  update public.account_deletion_challenges set state='sent',code_hash=repeat('b',64) where user_id=u;
  if not public.cancel_account_deletion_challenge(u,challenge,session_id) then raise exception 'Cancellation failed'; end if;
  if public.consume_account_deletion_challenge(u,challenge,session_id,email_hash,code_hash)<>'invalid' then raise exception 'Cancelled code accepted'; end if;
  raise notice 'Deletion challenge checks passed; rolling back.';
end $$;
rollback;
