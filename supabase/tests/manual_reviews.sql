-- Run only against a disposable development project after reviewing the migration.
-- Everything in this script is rolled back.
begin;
do $$
declare
  api_role text; item text; first_id bigint; low_id bigint; shown integer;
  bucket text := repeat('a',64);
begin
  foreach api_role in array array['anon','authenticated','service_role'] loop
    if has_schema_privilege(api_role,'themiteus_reviews_private','usage') then raise exception '% can use the private schema', api_role; end if;
    if has_table_privilege(api_role,'themiteus_reviews_private.reviews','select,insert,update,delete') then raise exception '% can access reviews', api_role; end if;
    foreach item in array array['themiteus_reviews_private.approve_review(bigint)','themiteus_reviews_private.reject_review(bigint,text)'] loop
      if has_function_privilege(api_role,item,'execute') then raise exception '% can moderate', api_role; end if;
    end loop;
    foreach item in array array['public.submit_private_review(text,text,text,text,integer,text,boolean)','public.list_published_reviews()'] loop
      if has_function_privilege(api_role,item,'execute') <> (api_role = 'service_role') then raise exception 'Incorrect permission for % on %', api_role, item; end if;
    end loop;
  end loop;

  delete from themiteus_reviews_private.reviews;
  delete from themiteus_reviews_private.review_rate_limits;
  if public.submit_private_review(bucket,'  Test  ','student','igcse',5,'A test review',true) <> 'saved_notify' then raise exception 'First review should notify'; end if;
  if public.submit_private_review(bucket,'','parent','sat',1,'A critical test review',true) <> 'saved' then raise exception 'Second review should not notify'; end if;
  begin
    perform public.submit_private_review(bucket,'','parent','sat',1,'No permission given',false);
    raise exception 'Saved without consent';
  exception when invalid_parameter_value then null; end;
  if exists (select 1 from public.list_published_reviews()) then raise exception 'A pending review is public'; end if;

  select id into first_id from themiteus_reviews_private.reviews where rating = 5 and display_name = 'Test';
  select id into low_id from themiteus_reviews_private.reviews where rating = 1 and display_name is null;
  perform themiteus_reviews_private.approve_review(first_id);
  perform themiteus_reviews_private.approve_review(low_id);
  select count(*) into shown from public.list_published_reviews();
  if shown <> 2 then raise exception 'Approved reviews are missing'; end if;
  begin
    perform themiteus_reviews_private.reject_review(low_id,'negative');
    raise exception 'Rejected for being negative';
  exception when check_violation then null; end;
  perform themiteus_reviews_private.reject_review(first_id,'spam');
  select count(*) into shown from public.list_published_reviews() where rating = 1;
  if shown <> 1 or (select count(*) from public.list_published_reviews()) <> 1 then raise exception 'Rejection did not unpublish only the chosen review'; end if;

  for i in 1..3 loop perform public.submit_private_review(bucket,'','student','other',3,'Another test review',true); end loop;
  if public.submit_private_review(bucket,'','student','other',3,'Another test review',true) <> 'limited' then raise exception 'Limit failed'; end if;
end $$;
rollback;
