# Private feedback setup

The form is disabled by default. No migration or infrastructure change is applied automatically. Follow these steps on a disposable development project first. Production authentication remains independent and disabled unless separately enabled.

1. Review `supabase/migrations/202612300001_private_feedback.sql` and `202612300002_feedback_reviews.sql`. In the intended Supabase development project's SQL editor, apply each file once, in that order. The form needs both, because `/api/feedback` calls `submit_private_feedback_v2` from the second one. Verify the project name and environment before running it, and confirm `themiteus_feedback_private` is not listed in the Data API exposed schemas. Do not apply it to production without a separate review and approval.
2. In that development project's SQL editor, run `supabase/tests/manual_feedback.sql`. It checks RPC grants, table access and a three-request limit in a transaction that rolls back. Also test concurrent calls and verify anonymous/authenticated Data API requests cannot read the private schema or execute the RPC. Never share a secret key with test clients.
3. Set these **server-only** environment variables for the intended environment: `SUPABASE_SECRET_KEY`, `FEEDBACK_RATE_SECRET`, `FEEDBACK_ENABLED=1`, and `FEEDBACK_ABUSE_CONTROLS_READY=1`. Set the existing `NEXT_PUBLIC_SUPABASE_URL` to that environment's project URL. Generate `FEEDBACK_RATE_SECRET` independently with a cryptographically secure random generator (at least 32 random bytes encoded as unpadded base64url); keep it out of Git and client bundles. Do not reuse a production key or database for local tests. Rotating the rate secret resets per-network buckets.
4. Before setting `FEEDBACK_ABUSE_CONTROLS_READY=1` on Vercel, configure and test a Vercel Firewall rule for `POST /api/feedback` to limit and block abusive traffic, including distributed sources; check plan availability and costs. The application relies on Vercel's platform-provided `x-vercel-forwarded-for` client IP and fails closed outside Vercel. Do not place an untrusted proxy in front of Vercel without validating the IP behavior. Monitor 429s and 5xxs, and account for students sharing school networks. The database also enforces 3 requests per network per 10 minutes and 200 per hour globally. Honeypots and these limits reduce abuse; they do not guarantee protection from distributed attacks. Turn `FEEDBACK_ENABLED` off if abuse occurs.
5. To test locally, configure the development project URL and its server-only `SUPABASE_SECRET_KEY` in `.env.local`, then run the following in PowerShell from the project directory. The random rate key stays in this shell; do not print or commit it:

   ```powershell
   $feedbackBytes = New-Object byte[] 32
   $feedbackRng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
   $feedbackRng.GetBytes($feedbackBytes)
   $feedbackRng.Dispose()
   $env:FEEDBACK_RATE_SECRET = [Convert]::ToBase64String($feedbackBytes).TrimEnd('=').Replace('+','-').Replace('/','_')
   $env:FEEDBACK_ENABLED = '1'
   $env:FEEDBACK_ABUSE_CONTROLS_READY = '1'
   $env:FEEDBACK_LOCAL_TEST = '1'
   npm run dev
   ```

   Open `http://127.0.0.1:3000/feedback`. The local test uses one shared local rate bucket, not a trusted external IP. Submit disposable text, verify a saved row, test validation and rate limiting. Stop the server with Ctrl+C, then run `Remove-Item Env:FEEDBACK_LOCAL_TEST, Env:FEEDBACK_ENABLED, Env:FEEDBACK_ABUSE_CONTROLS_READY, Env:FEEDBACK_RATE_SECRET`. Do not point local testing at production.
6. Authorized team members can view submissions in the Supabase project's SQL editor, for example `select id, category, page_topic, message, created_at from themiteus_feedback_private.feedback_submissions order by created_at desc;`. Access is restricted by Supabase project membership and SQL-editor privileges. Review project membership, access logs and backups; the public Data API cannot read the private table. Decide and document a deletion and backup retention schedule before enabling the public form. Anonymous submissions are not linked to accounts and may not be identifiable for individual deletion.
7. For production, separately apply and test the reviewed migration in the approved production project, set that project's secret and a distinct rate secret in Vercel's Production environment, configure and verify edge protections, and explicitly enable feedback. Verify save, failure, rate-limit and privacy behavior before announcing availability. Changes to environment variables require a deployment; do not expose or print secret values.

`/reviews` is separate: it has its own private table, approval step, switches and edge abuse control. See `docs/reviews-setup.md`.
