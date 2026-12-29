# Authentication abuse controls: deployment preparation

These controls are **not configured by this repository**. Assign an owner and verify availability and costs on the actual plan before applying anything. Do not use process-local counters for serverless rate limits; they do not coordinate across instances.

## Existing controls

The reviewed deletion-code migration limits an account to one request per 60 seconds, five per hour and five incorrect attempts per challenge. It binds codes to the account and session. These controls do not limit distributed requests across many accounts or protect Supabase's public Auth endpoints. Verify the migration and grants in each isolated project; do not assume it has been applied.

## Proposed edge rules

In Vercel Firewall, create separate **log-only** rules matching request method `POST` and exact paths `/api/account/delete/start` and `/api/account/delete`. Measure normal usage on disposable staging accounts, including shared school networks and retries. Select per-IP limits based on observed traffic, allow for NAT/shared networks, and alert before changing a rule to 429. Do not trust a client-supplied forwarding header as an IP identity. Test that a legitimate student can complete deletion and that 429 responses are understandable. Apply rules to production only after review and approval; rate-limit feature availability and billing depend on the Vercel plan.

Configure separate limits for Supabase Auth in the Supabase project, because callers can reach it without going through Vercel. Review provider-specific limits and test Google OAuth, refresh and sign-out without weakening them. CAPTCHA is a separate integration and must not be switched on until its client flow, accessibility, privacy and costs are tested. If a durable distributed limiter is needed beyond the platform's available controls, treat its selection and cost as a separate approval; do not add a paid service implicitly.

### Public feedback form

`POST /api/feedback` needs no account and sends one email per accepted request through the same Resend account that delivers deletion codes, so abuse could use up that quota. Add a per-IP Vercel Firewall rate limit for this exact path before enabling the form. The route itself checks the origin, body size and field lengths, uses a hidden field against simple bots, and only ever sends to the configured address.

The form stays closed until the server-only `FEEDBACK_TO_EMAIL` is set alongside `RESEND_API_KEY` and `RESEND_FROM_EMAIL`. The page reads this at build time, so redeploy after changing it.

## Monitoring and response

- Set alerts on request rates, 429/5xx rates, deletion-code send failures, Supabase Auth failures, suspicious account creation and Resend volume or quota consumption. Establish the normal range during staging instead of inventing production thresholds.
- Record aggregate counts, endpoint, status class and time. Never log JWTs, cookies, verification codes, request bodies, email addresses or Supabase secret keys. Firewall/platform logs may still contain IP or network metadata; configure access, retention and privacy disclosures accordingly.
- Assign an on-call owner and a backup. Document how to disable staging or production authentication, revoke sessions, pause email sending, preserve evidence securely and contact affected users. Test the response with disposable accounts.
- Periodically review provider quotas, unexpected spend, permission changes, audit logs, backup recovery and dependency advisories. Confirm retention and incident reporting obligations with the responsible organization.

References: [Vercel WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting), [Vercel WAF pricing](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing), [Supabase Auth rate limits](https://supabase.com/docs/guides/auth/rate-limits).
