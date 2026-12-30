-- Apply manually after 202612300001_private_feedback.sql; existing submissions are retained.
alter table themiteus_feedback_private.feedback_submissions add column rating smallint;
alter table themiteus_feedback_private.feedback_submissions drop constraint feedback_submissions_category_check;
alter table themiteus_feedback_private.feedback_submissions add constraint feedback_submissions_category_check check (category in ('idea','bug','content','resource','general','review'));
alter table themiteus_feedback_private.feedback_submissions drop constraint feedback_submissions_message_check;
alter table themiteus_feedback_private.feedback_submissions add constraint feedback_submissions_message_check check (char_length(message) between 10 and case when category = 'review' then 2000 else 800 end);
alter table themiteus_feedback_private.feedback_submissions add constraint feedback_review_rating_check check ((category = 'review' and rating is not null and rating between 1 and 5 and char_length(btrim(page_topic)) > 0) or (category <> 'review' and rating is null));

create function public.submit_private_feedback_v2(p_bucket text, p_category text, p_page_topic text, p_message text, p_rating integer)
returns text language plpgsql security definer set search_path = '' as $$
declare t timestamptz := clock_timestamp(); per_ip integer; overall integer;
begin
  if p_bucket is null or p_bucket !~ '^[0-9a-f]{64}$' or p_category is null or p_category not in ('idea','bug','content','resource','review') or p_page_topic is null or char_length(p_page_topic)>200 or p_message is null or char_length(btrim(p_message)) < 10 or char_length(btrim(p_message)) > (case when p_category = 'review' then 2000 else 800 end) or (p_category = 'review' and (char_length(btrim(p_page_topic)) = 0 or p_rating is null or p_rating not between 1 and 5)) or (p_category <> 'review' and p_rating is not null) then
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
  insert into themiteus_feedback_private.feedback_submissions(category,page_topic,message,rating) values (p_category,btrim(p_page_topic),btrim(p_message),p_rating);
  return 'saved';
end; $$;
revoke all on function public.submit_private_feedback_v2(text,text,text,text,integer) from public, anon, authenticated, service_role;
grant execute on function public.submit_private_feedback_v2(text,text,text,text,integer) to service_role;
