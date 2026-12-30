-- Review and apply manually to the intended Supabase project only.
-- Independent of the feedback migrations. See docs/reviews-setup.md.
create schema if not exists themiteus_reviews_private;
revoke all on schema themiteus_reviews_private from public, anon, authenticated, service_role;

create table themiteus_reviews_private.reviews (
  id bigint generated always as identity primary key,
  -- Null means the author chose to be published as Anonymous.
  display_name text check (char_length(btrim(display_name)) between 1 and 40),
  role text not null check (role in ('student','teacher','parent','other')),
  exam text not null check (exam in ('igcse','dim','sat','multiple','other')),
  rating smallint not null check (rating between 1 and 5),
  body text not null check (char_length(btrim(body)) between 10 and 2000),
  consented_at timestamptz not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  -- There is deliberately no reason that refers to the rating or to criticism.
  rejection_reason text check (rejection_reason in ('spam','abusive','personal_information','not_genuine','off_topic')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz,
  published_at timestamptz,
  constraint reviews_rejection_has_reason check ((status = 'rejected') = (rejection_reason is not null)),
  constraint reviews_only_approved_published check ((status = 'approved') = (published_at is not null))
);
create index reviews_published on themiteus_reviews_private.reviews (published_at desc, id desc) where status = 'approved';
alter table themiteus_reviews_private.reviews enable row level security;
revoke all on themiteus_reviews_private.reviews from public, anon, authenticated, service_role;

create table themiteus_reviews_private.review_rate_limits (
  key text primary key,
  window_started timestamptz not null,
  attempts integer not null check (attempts >= 0)
);
alter table themiteus_reviews_private.review_rate_limits enable row level security;
revoke all on themiteus_reviews_private.review_rate_limits from public, anon, authenticated, service_role;

-- The server validates the origin, bot trap and trusted edge address and passes
-- only an HMAC of the address. The locks and insert share one transaction.
-- Returns 'saved_notify' at most once an hour, so notices cannot drain the
-- email quota that account-deletion codes also depend on.
create function public.submit_private_review(p_bucket text, p_display_name text, p_role text, p_exam text, p_rating integer, p_body text, p_consent boolean)
returns text language plpgsql security definer set search_path = '' as $$
declare t timestamptz := clock_timestamp(); per_ip integer; overall integer; notify boolean;
begin
  if p_bucket is null or p_bucket !~ '^[0-9a-f]{64}$' or p_consent is not true
    or p_role is null or p_role not in ('student','teacher','parent','other')
    or p_exam is null or p_exam not in ('igcse','dim','sat','multiple','other')
    or p_rating is null or p_rating not between 1 and 5
    or p_body is null or char_length(btrim(p_body)) not between 10 and 2000
    or char_length(btrim(coalesce(p_display_name,''))) > 40 then
    raise exception 'Invalid review' using errcode='22023';
  end if;
  -- A global lock limits total writes, including distributed traffic.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('themiteus-reviews-global', 0));
  delete from themiteus_reviews_private.review_rate_limits where window_started < t - interval '2 hours';
  insert into themiteus_reviews_private.review_rate_limits as r(key,window_started,attempts) values (p_bucket,t,1)
    on conflict(key) do update set window_started=case when r.window_started <= t-interval '10 minutes' then t else r.window_started end,
      attempts=case when r.window_started <= t-interval '10 minutes' then 1 else r.attempts+1 end returning attempts into per_ip;
  if per_ip > 5 then return 'limited'; end if;
  insert into themiteus_reviews_private.review_rate_limits as r(key,window_started,attempts) values ('global',t,1)
    on conflict(key) do update set window_started=case when r.window_started <= t-interval '1 hour' then t else r.window_started end,
      attempts=case when r.window_started <= t-interval '1 hour' then 1 else r.attempts+1 end returning attempts into overall;
  if overall > 100 then return 'limited'; end if;
  notify := not exists (select 1 from themiteus_reviews_private.reviews where created_at > t - interval '1 hour');
  insert into themiteus_reviews_private.reviews(display_name,role,exam,rating,body,consented_at,created_at)
    values (nullif(btrim(coalesce(p_display_name,'')),''),p_role,p_exam,p_rating,btrim(p_body),t,t);
  return case when notify then 'saved_notify' else 'saved' end;
end; $$;
revoke all on function public.submit_private_review(text,text,text,text,integer,text,boolean) from public, anon, authenticated, service_role;
grant execute on function public.submit_private_review(text,text,text,text,integer,text,boolean) to service_role;

-- The only read path for the website. It returns approved reviews and no IDs,
-- submission times or moderation details. Order never depends on the rating.
create function public.list_published_reviews()
returns table (display_name text, role text, exam text, rating integer, body text, published_on date)
language sql stable security definer set search_path = '' as $$
  select r.display_name, r.role, r.exam, r.rating::integer, r.body, (r.published_at at time zone 'UTC')::date
  from themiteus_reviews_private.reviews r
  where r.status = 'approved'
  order by r.published_at desc, r.id desc
  limit 300;
$$;
revoke all on function public.list_published_reviews() from public, anon, authenticated, service_role;
grant execute on function public.list_published_reviews() to service_role;

-- Moderation runs only in the SQL editor. No API role, including the website's
-- own service role, can approve or reject a review.
create function themiteus_reviews_private.approve_review(p_id bigint)
returns text language plpgsql set search_path = '' as $$
begin
  update themiteus_reviews_private.reviews set status='approved', reviewed_at=now(), published_at=now() where id=p_id and status='pending';
  if not found then raise exception 'Review % is not pending', p_id; end if;
  return 'approved';
end; $$;
revoke all on function themiteus_reviews_private.approve_review(bigint) from public, anon, authenticated, service_role;

create function themiteus_reviews_private.reject_review(p_id bigint, p_reason text)
returns text language plpgsql set search_path = '' as $$
begin
  if p_reason is null then raise exception 'A rejection needs a reason'; end if;
  update themiteus_reviews_private.reviews set status='rejected', rejection_reason=p_reason, reviewed_at=now(), published_at=null where id=p_id and status in ('pending','approved');
  if not found then raise exception 'Review % is not pending or approved', p_id; end if;
  return 'rejected';
end; $$;
revoke all on function themiteus_reviews_private.reject_review(bigint,text) from public, anon, authenticated, service_role;
