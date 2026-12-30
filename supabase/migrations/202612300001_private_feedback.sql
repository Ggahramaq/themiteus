-- Review and apply manually to the intended Supabase project only.
create schema if not exists themiteus_feedback_private;
revoke all on schema themiteus_feedback_private from public, anon, authenticated;

create table themiteus_feedback_private.feedback_submissions (
  id bigint generated always as identity primary key,
  category text not null check (category in ('idea','bug','content','resource','general')),
  page_topic text not null default '' check (char_length(page_topic) <= 200),
  message text not null check (char_length(message) between 10 and 800),
  created_at timestamptz not null default now()
);
alter table themiteus_feedback_private.feedback_submissions enable row level security;
revoke all on themiteus_feedback_private.feedback_submissions from public, anon, authenticated, service_role;

create table themiteus_feedback_private.feedback_rate_limits (
  key text primary key,
  window_started timestamptz not null,
  attempts integer not null check (attempts >= 0)
);
alter table themiteus_feedback_private.feedback_rate_limits enable row level security;
revoke all on themiteus_feedback_private.feedback_rate_limits from public, anon, authenticated, service_role;

-- The server validates the origin, bot trap and trusted edge address and passes
-- only an HMAC of the address. The locks and insert share one transaction.
create function public.submit_private_feedback(p_bucket text, p_category text, p_page_topic text, p_message text)
returns text language plpgsql security definer set search_path = '' as $$
declare t timestamptz := clock_timestamp(); per_ip integer; overall integer;
begin
  if p_bucket is null or p_bucket !~ '^[0-9a-f]{64}$' or p_category is null or p_category not in ('idea','bug','content','resource','general') or p_page_topic is null or char_length(p_page_topic)>200 or p_message is null or char_length(btrim(p_message)) not between 10 and 800 then
    raise exception 'Invalid feedback' using errcode='22023';
  end if;
  -- A global lock limits total writes, including distributed traffic.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('themiteus-feedback-global', 0));
  delete from themiteus_feedback_private.feedback_rate_limits where window_started < t - interval '2 hours';
  insert into themiteus_feedback_private.feedback_rate_limits as r(key,window_started,attempts) values (p_bucket,t,1)
    on conflict(key) do update set window_started=case when r.window_started <= t-interval '10 minutes' then t else r.window_started end,
      attempts=case when r.window_started <= t-interval '10 minutes' then 1 else r.attempts+1 end returning attempts into per_ip;
  if per_ip > 3 then return 'limited'; end if;
  insert into themiteus_feedback_private.feedback_rate_limits as r(key,window_started,attempts) values ('global',t,1)
    on conflict(key) do update set window_started=case when r.window_started <= t-interval '1 hour' then t else r.window_started end,
      attempts=case when r.window_started <= t-interval '1 hour' then 1 else r.attempts+1 end returning attempts into overall;
  if overall > 200 then return 'limited'; end if;
  insert into themiteus_feedback_private.feedback_submissions(category,page_topic,message) values (p_category,btrim(p_page_topic),btrim(p_message));
  return 'saved';
end; $$;
revoke all on function public.submit_private_feedback(text,text,text,text) from public, anon, authenticated, service_role;
grant execute on function public.submit_private_feedback(text,text,text,text) to service_role;
