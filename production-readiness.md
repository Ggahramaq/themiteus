# Production readiness: authentication and learning data

**Status: not ready for production authentication.** This is a local code review and test record, not a penetration test or a legal opinion. The application deliberately enables account services only when `NODE_ENV=development`, `THEMITEUS_LOCAL_AUTH_TEST=1`, and the origin is exactly `http://localhost:3000`. Production configuration alone cannot enable sign-in. Do not remove that gate until the blockers below are resolved and a separately reviewed production implementation has passed testing.

## Findings and launch blockers

| Severity | Finding | Required action |
| --- | --- | --- |
| High | Provider restrictions are checked by application endpoints, not by Supabase Auth or every database policy. An enabled alternative provider or existing linked identity can obtain a valid Supabase session directly. | Disable all non-Google providers, email/password and manual linking in each project; review existing linked identities without automatically modifying them. Test direct Auth calls and all database access with each identity. Decide whether a trusted server-side provider/session enforcement layer is required. |
| High | Auth access tokens are stateless and can remain valid until expiry after user deletion. Workspace foreign keys and owner policies reduce exposure but do not establish immediate revocation for every present or future API. | Test residual tokens after account deletion against every exposed API and RPC, choose an appropriately short JWT lifetime, and use an independently verified server-side session check for sensitive operations. Treat any remaining access as a blocker. |
| High | Production authentication is intentionally disabled; its future origin allowlist, secure cookie behavior, deployment, concurrency and isolation have not been verified end to end. | Design and review a production enablement change separately; test it on a protected staging deployment using isolated infrastructure before authorizing launch. |
| High | The user-facing privacy disclosures, children's privacy and operational retention arrangements require legal and organizational review. The engineering review is not a published compliance determination. | Publish translated disclosures identifying the responsible organization and contact, Google, Supabase, Resend and hosting; data uses, storage, regions, retention and backup deletion, rights and requests. Obtain advice on minors, consent and transfers. |
| Medium | The installed production dependency audit reported moderate advisories for Next.js and transitive `semver`. An attempted package update did not complete in the current environment. | Run `npm audit --omit=dev`, update Next.js and its matching ESLint config to a supported patched release and resolve `semver`, then rerun audit and the complete test/build suite. Do not use `npm audit fix --force` blindly. |
| Medium | Local browser storage and exported JSON are unencrypted and accessible to others using the same browser profile. Pending changes on other devices cannot be exported from this device. | Clearly disclose shared-device risk and scope of export; manually verify account switching and deletion on shared profiles and multiple devices. |
| Medium | Deletion email issuance is limited per account by database counters; there is no separately verified infrastructure-wide IP, abuse or budget limit. Request parsing is bounded, but this is not an infrastructure rate limiter. | Configure and test appropriate provider/API abuse controls and alerts without exposing codes or personal data. Verify delivery, tracking settings, failure behavior and retry limits with disposable accounts. |
| Medium | Third-party HTML in revision notes is rendered from project content with `dangerouslySetInnerHTML`. It is not a general-purpose sanitizer. | Review the content generation and change-control pipeline; never insert user-supplied HTML there without a vetted sanitizer. Review a compatible Content Security Policy and deploy it in report-only mode first. |
| Medium | A complete Git-history secret scan and review of client artifacts have not been performed. Checking common `.env` paths does not prove no secret exists elsewhere. | Use an approved secret scanner across all reachable history and client build artifacts without printing matches; investigate privately and rotate any exposed secret. Review logs and deployment environment scopes. |
| Low | The application sets `nosniff`, same-origin framing and a referrer policy. A tested CSP and verified production HSTS/edge headers are not established here. | Validate actual response headers on protected staging and production, including Vercel's HTTPS/HSTS configuration; test integrations before enforcing CSP. |

## Configuration, after approval

1. **Isolation:** Create separate Supabase projects, Google OAuth clients and Resend credentials for development/staging and production. Use disposable accounts and synthetic study data in development. Never point a preview deployment or local test at production data. Restrict project, provider and Vercel access; enable MFA and document ownership, backups and incident contacts.
2. **Supabase:** In the target project's Auth URL configuration, set the approved site URL and exact callback allowlist. For production the callback is `https://themiteus.study/auth/callback`; development uses `http://localhost:3000/auth/callback` on the development project only. Configure Google as the sole allowed provider; turn off other providers, email/password registration and manual linking. Review automatic linking, pre-existing identities, JWT expiry, rate limits, explicit grants and RLS. Verify changes with direct API tests, not just UI checks.
3. **Google Cloud:** Use a separate web OAuth client per environment. Register the relevant Supabase project's Google callback shown in Supabase provider settings as the authorized redirect URI, not the application's `/auth/callback`. Configure the consent screen, verified domain, application name, support and privacy-policy links, minimum identity scopes and test users. Complete Google's applicable verification and publishing requirements before moving beyond test mode; do not assume these requirements are already satisfied.
4. **Resend:** Verify the intended sending domain and DNS for each environment; create a restricted sending key and verified sender. Disable click and open tracking in the domain settings. Set `RESEND_TRACKING_DISABLED=1` only after confirming this; it is an operator attestation, not a provider API check. Review quotas, alerts, delivery logs, retention and privacy. Do not enable email sign-in.
5. **Vercel:** Under Project Settings > Environment Variables, assign each value only to its intended environment. Use development/staging services for Preview and development, and production services only for Production. Verify no secret is prefixed with `NEXT_PUBLIC_`, exposed in logs or included in client assets. Environment changes apply to new deployments. Configure deployment protection for staging and restrict who can change environment settings. Do not enable auth using the development-only flag.

### Environment variable names

| Name | Role |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Public URL of the environment's Supabase project. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Browser-visible publishable key; RLS and grants are essential. |
| `SUPABASE_SECRET_KEY` | Server-only privileged Supabase key for deletion; never expose to the browser. |
| `DELETION_AUTH_SECRET` | Server-only random deletion HMAC key, at least 32 random bytes in unpadded base64url. Generate separately per environment and store securely. |
| `RESEND_API_KEY` | Server-only, restricted Resend sending key. |
| `RESEND_FROM_EMAIL` | Verified sending address. |
| `RESEND_TRACKING_DISABLED` | Set to `1` only after manual verification of disabled tracking. |
| `THEMITEUS_LOCAL_AUTH_TEST` | Local development flag only; never treat it as a production switch. |

`NODE_ENV` is supplied by the runtime. `NEXT_BUILD_DIR` is an optional build setting, not a secret. Never paste values into tickets, screenshots or logs.

## Migrations and live security verification

Review the exact SQL before using it in a separate target project: `supabase/migrations/202612270001_learning_workspaces.sql`, `202612270002_workspace_cas.sql`, and `202612290001_account_deletion_codes.sql`. The owner reports the development migrations and manual testing have succeeded; verify the target project's migration history instead of rerunning them. Do not apply any migration automatically. Use the rollback-based development scripts `supabase/tests/manual_workspace_rls.sql` and `manual_account_deletion_codes.sql` only after reading their prerequisites and confirming a disposable project.

Test with at least two disposable accounts and a guest: cross-owner reads and every write/RPC, malformed documents, direct write bypass, anonymous and disallowed-provider sessions, concurrent CAS conflicts, stale tokens after deletion, code expiry, replay, simultaneous code use, wrong session, five failed attempts, resend and hourly limits, and mail/database failure. Verify RLS and service-only function execution using the actual exposed API roles and separate connections. Verify that deleted users' cloud rows cascade, other users and guest data survive, and caches on all open tabs are cleared. Other devices may retain local data and backups may follow separate retention periods.

## Deployment, monitoring and rollback

Only after a separate approval, publish a protected staging deployment with staging-only credentials and run the checks above. Review logs for accidental personal data or secrets, set alerts for auth/deletion failures, suspicious activity, mail volume, rate limits and costs, and establish an incident response contact. Complete browser, mobile, accessibility, theme/language, timer, offline, conflict, migration, export and deletion tests. Measure page load and navigation performance; no performance benchmark was performed in this review.

Before any approved production deployment, record the previous known-good application release, schema version, backup/recovery procedure and named rollback owner. Roll back application code using Vercel's deployment controls if needed, disable affected authentication/provider paths at Supabase if abuse occurs, and preserve evidence without logging credentials or codes. Database rollback and restoration need a separately reviewed plan; redeploying application code does not reverse schema/data changes. Notify affected users and follow the incident plan where required.

## Evidence and limitations

Source review confirms same-origin checks on state-changing account endpoints, server-verified user identity for deletion, keyed OTP hashes, database row-lock consumption, owner-derived CAS and explicit service-role function grants. Automated tests use mocks and cannot establish actual Supabase permissions, Google/Resend settings, email delivery, production headers or distributed behavior. `.env.local` is ignored and the standard `.env` paths were not found tracked in reachable Git history; no claim is made that all secrets in all history or build output have been scanned. Existing local changes were preserved; no external services were modified, no migrations run and no deployment made.

References: [Supabase user management and token expiry](https://supabase.com/docs/guides/auth/managing-user-data), [Vercel environments](https://vercel.com/docs/deployments/environments), [Vercel environment variables](https://vercel.com/docs/environment-variables).
