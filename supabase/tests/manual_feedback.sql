-- Run only against a disposable development project after reviewing the migration.
-- Everything in this script is rolled back.
begin;
do $$
begin
  if has_table_privilege('anon','themiteus_feedback_private.feedback_submissions','select') or has_table_privilege('authenticated','themiteus_feedback_private.feedback_submissions','select') or has_table_privilege('service_role','themiteus_feedback_private.feedback_submissions','select') then raise exception 'Unexpected table access'; end if;
  if has_function_privilege('anon','public.submit_private_feedback(text,text,text,text)','execute') or has_function_privilege('authenticated','public.submit_private_feedback(text,text,text,text)','execute') or not has_function_privilege('service_role','public.submit_private_feedback(text,text,text,text)','execute') then raise exception 'Incorrect function permissions'; end if;
  if public.submit_private_feedback(repeat('a',64),'idea','','A test message') <> 'saved' then raise exception 'First request failed'; end if;
  if public.submit_private_feedback(repeat('a',64),'idea','','A test message') <> 'saved' then raise exception 'Second request failed'; end if;
  if public.submit_private_feedback(repeat('a',64),'idea','','A test message') <> 'saved' then raise exception 'Third request failed'; end if;
  if public.submit_private_feedback(repeat('a',64),'idea','','A test message') <> 'limited' then raise exception 'Limit failed'; end if;
end $$;
rollback;
