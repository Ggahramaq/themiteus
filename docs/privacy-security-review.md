# Privacy and security review: Phase 4.5

Update: a three-language `/privacy` notice is implemented. It intentionally states that the responsible organization, privacy contact, provider/backup retention and age/consent requirements remain to be confirmed before public accounts launch. The owner and qualified counsel must review and complete those details; this page is not a legal compliance determination. See `launch-checklist.md`.

This is an engineering review, not a published privacy notice or a legal compliance determination. Authentication remains limited to local development.

## Current processing

- Google and Supabase process identity, email, profile information, authentication and session data when a student signs in. Supabase stores the account's workspace; the browser stores account-scoped pending copies and local guest data. Browser storage is not encrypted against a person with access to the same browser profile.
- Resend processes the verified recipient address and the account-deletion verification email. Open and click tracking must be disabled in the Resend domain settings; this is a manual prerequisite and has not been verified by the application. Email sign-in remains disabled.
- Dashboard learning activity, preferences and submitted Mark Scheme Tester history are included in the synchronized workspace. Calculator state, timers, drafts and revision-note reading state remain local. An explicit guest import retains its original guest copy.
- Export downloads the server-verified profile and workspace plus this browser's current account copy, pending account copies and timers. The current copy can contain a newer explicitly selected theme than the cloud version; its `dirty` flag indicates whether it is awaiting synchronization. Other devices' unsynchronized data cannot be retrieved from this browser. The downloaded file is unencrypted and may contain sensitive study information.
- Legacy practice results are assigned deterministic IDs from their question and completion time, with separate suffixes for repeated records. Their original fields and existing IDs are retained. Imported and cloud copies use the same normalization and CAS conflict handling.
- When changing theme on a public page without a mounted account workspace, the app verifies the session before saving the choice. If verification is unavailable, the choice only applies to the current view; it is not written to a guest or another account's storage. Once a verified account queue is written, a failed cloud save remains pending for workspace recovery.
- The site's past-paper links lead to third-party services. Hosting, authentication providers, analytics or external resources may receive network and device information; confirm the actual configured services before publishing a notice.

## Required before public launch

1. Publish an accessible, translated privacy notice identifying the responsible organization and contact, the categories and purposes of data processing, service providers and regions, retention and deletion periods (including backups), student rights and a working request procedure. Confirm the actual providers and their settings instead of assuming them.
2. Obtain qualified advice for applicable privacy and children's requirements, including age thresholds, parental consent where required, minimum data collection, international transfers and security incident response. Do not claim compliance until assessed.
3. Independently verify email-code account deletion against disposable development accounts, including the unapplied challenge migration, Resend delivery and tracking settings, service credentials, revocation, cascade deletion, backup retention and multi-tab cleanup. Deletion fails closed until the database migration and server-only configuration are available. No secret credential should be sent to a browser or committed.
4. Verify live database permissions and policies using independent accounts; ensure authenticated users cannot modify another account's rows or bypass the CAS function. Existing SQL restricts direct writes and derives the owner inside CAS, but policies and privileges in the live project must be checked independently. The SQL checks document shape and size, not every field's educational meaning.
5. In Supabase, disable all unwanted providers, email/password registration and manual identity linking. Google-only controls in the application cannot prevent a direct call to Supabase Auth; automatic identity linking and existing linked identities must be reviewed at the provider boundary. Do not unlink or delete identities without an explicit review.
6. Assess rate limiting and abuse controls, CSRF and origin enforcement, server configuration, XSS, access-token lifetime and revocation. Deleting a Supabase user does not instantly revoke an already issued JWT; validate active sessions for sensitive operations and consider this when designing RLS.
7. Test guest import, conflict resolution, offline queues, account switching, export and deletion across multiple browsers and tabs, including failed networks and users with pre-existing linked identities. Do not use real students' information in development.

The deletion-code migration is prepared but has not been applied. No production configuration has been changed.
