# Reviews setup

`/reviews` shows an empty state, and the review form at `/feedback?mode=review` can be filled in and previewed but not submitted, until the steps below are done. Nothing is applied automatically. Use a disposable Supabase project first.

## How it works

1. A visitor writes, previews and confirms a review at `/feedback?mode=review`. `/api/reviews` validates the request, checks consent and saves it as pending.
2. An authorized team member reviews the pending submission in the Supabase SQL editor and approves or rejects it using the queries below.
3. The Reviews page reads only approved reviews, without private IDs or submission times. It fetches the current list on each request so rejected reviews are not served from a stale page cache. An already-open browser page must be refreshed to see changes.
4. If `RESEND_API_KEY`, `RESEND_FROM_EMAIL` and `FEEDBACK_TO_EMAIL` are configured, an optional email can notify the team that a review is waiting. The email excludes the review's content and is limited to at most one per hour.

## Activate

1. Review and run `supabase/migrations/202612300003_private_reviews.sql` once if it has not already been applied. Use the intended project only. Confirm `themiteus_reviews_private` is not in the Data API's exposed schemas. The previous auto-publishing migration `202612300004_public_review_submission.sql` was removed and must not be applied. If it was already applied anywhere, do not enable submissions there until the unintended function has been independently removed and its permissions verified.
2. In the disposable project, run `supabase/tests/manual_reviews.sql`. It checks permissions, limits and moderation, then rolls back.
3. In Vercel Firewall, add and test a rate limit for `POST /api/reviews`. Check plan availability and cost first. The database also allows only 5 reviews per network every 10 minutes and 100 per hour in total.
4. Set these server-only variables, then redeploy:

   | Variable | Purpose |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY` | Already used by the site |
   | `FEEDBACK_RATE_SECRET` | Shared with feedback; see `docs/feedback-setup.md` to generate it |
   | `REVIEWS_ENABLED=1` | Shows approved reviews |
   | `REVIEWS_ABUSE_CONTROLS_READY=1` | Opens the form. Set it only after step 3 |

5. Before opening the form, settle the retention period and whether younger students need a parent's or guardian's consent to publish. `/privacy` says the retention period is still being determined.

To stop new reviews and keep the published ones, remove `REVIEWS_ABUSE_CONTROLS_READY` and redeploy.

To test locally, use a development project, set the variables above plus `FEEDBACK_LOCAL_TEST=1` in the shell that runs `npm run dev`, and open `http://localhost:3000/feedback?mode=review`.

## Moderate

```sql
-- Waiting reviews, oldest first
select id, rating, display_name, role, exam, body, created_at
from themiteus_reviews_private.reviews where status = 'pending' order by created_at;

-- Approve one pending review, replacing 123 with its ID.
select themiteus_reviews_private.approve_review(123);

-- Reasons: spam, abusive, personal_information, not_genuine, off_topic
-- Reject one pending or approved review, replacing the ID and reason.
select themiteus_reviews_private.reject_review(123, 'spam');
```

- A low rating or criticism is not a reason to reject a review, and there is no such reason to choose. Never edit a rating or the text: reject a review that contains private information instead.
- `reject_review` also takes down a review that is already published. If an author withdraws permission, delete the row: `delete from themiteus_reviews_private.reviews where id = 123;`
- To check that criticism is not being filtered out, compare decisions by rating: `select rating, status, count(*) from themiteus_reviews_private.reviews group by 1, 2 order by 1, 2;`
