# Authentication and sync: implementation prerequisites

## Local-only account deletion verification

The deletion flow is disabled outside the existing local development authentication mode. Do not test it against production or with an irreplaceable account. Google account selection, OAuth token issuance and Supabase token refresh do not prove a fresh Google login. The flow requires a signed Google ID token whose `auth_time` is within the previous five minutes and whose `sub` matches the verified Google identity on the Supabase user. If the claim is unavailable or stale, deletion is refused. Google documents that its Security Bundle requires a published, verified OAuth app; a test OAuth client alone does not guarantee this claim. Review the effects before changing an OAuth app's publishing status, and use a separate development project where possible; this does not enable Themiteus production authentication. Google may not force reauthentication from an existing Google session; if so, sign out of Google and sign in again, or use a separate browser session, and restart the flow. Do not bypass the check.

Before testing, configure the following in the ignored local `.env.local` file, never in `NEXT_PUBLIC_` variables or Git:

1. `SUPABASE_SECRET_KEY`: a secret API key for **themiteus-prep-dev**, created in that project's Supabase dashboard. The server uses it only for Auth Admin deletion. Do not use a production key.
2. `GOOGLE_REAUTH_CLIENT_ID` and `GOOGLE_REAUTH_CLIENT_SECRET`: credentials for a Google OAuth **web application** permitted to request `openid email`. In Google Cloud, add the exact authorized redirect URI `http://localhost:3000/api/account/delete/callback`. For Google's Security Bundle, its instructions say to check **Audience → Publishing status: In production**, **Verification Center → Verified**, then enable **Settings → Advanced Settings → Session age claims**. These OAuth-app settings may have effects beyond this local test; do not change them without review. If the claim is unavailable, deletion stays disabled. Keep the client secret server-only.
3. `DELETION_AUTH_SECRET`: a random secret of at least 32 bytes encoded as unpadded base64url. Generate it locally in PowerShell using `[Convert]::ToBase64String([Security.Cryptography.RandomNumberGenerator]::GetBytes(32)).TrimEnd('=').Replace('+','-').Replace('/','_')` and place the result in `.env.local`. Do not share it. Restart the development server after editing environment variables.

Run `$env:THEMITEUS_LOCAL_AUTH_TEST = '1'` and `npx --no-install next dev --hostname 127.0.0.1 --port 3000`. Create two disposable Google accounts and guest data; keep one account and the guest data as controls. On the account to delete, save cloud and unsynchronized data, open the same account in a second tab, and export anything you want to retain. In account settings, choose Delete account, review the warning, select Verify with Google, sign in as the same Google subject and, after returning, type `DELETE`. Confirm the first browser returns to the homepage, the second tab is locked or signed out, the account disappears from Supabase Auth and its `learning_workspaces` row is gone, while the second account and guest data remain. Test cancel, a different Google account, expired proof, replay and a network failure separately. A failed or ambiguous network request must retain local data; check Supabase before retrying.

Google's authorization code is redeemed exactly once on the server, after final confirmation; it is bound to a short-lived signed HttpOnly cookie, a PKCE verifier, state, nonce, the current Supabase session and the Google subject. A failed deletion after code redemption requires a new Google verification. `SUPABASE_SECRET_KEY` is used only on the server, and the target UID comes from the verified server session. Other browsers and devices cannot be remotely cleared of their local caches; users must clear them separately. Backups may remain subject to the provider's retention policy.

**Residual token audit:** Supabase access tokens are stateless and can remain valid until expiry even after the user is deleted. The existing workspace row cascades on Auth deletion and its foreign key prevents a deleted user from recreating it; the CAS function still checks the JWT identity. This does not prove every future table or external service is protected. Manually test old tokens against all exposed APIs and policies, keep access-token lifetime appropriately short, and require live session verification for sensitive endpoints. Do not enable production authentication until this and the Google claim flow are independently reviewed and verified.

## Phase 4.4 local verification

Use a disposable Google account and a separate browser profile in the development project. As a guest, create a study task and a practice result; sign in, open the guest-progress preview, and import it. Account values take precedence where guest values conflict. The original guest copy is intentionally retained on the device; this implementation does not delete it. Verify that unfinished answers, timers, SAT calculator state and guest theme or language are not imported.

Open the same account in two tabs. Create different tasks in each tab, wait for synchronization, and verify both appear in both tabs. Edit the same task differently while one tab is offline, reconnect, select **Review** and choose the desired version for each conflict. Confirm that independent changes remain. Disconnect again, edit, refresh that tab and reconnect; pending edits should be retried. Close a tab with pending edits and reopen the account to exercise recovery of closed-tab queues. Test account switching and a confirmed expired session separately. Never use irreplaceable data for these development tests.

Pending copies are stored per account and per browser tab in unencrypted local storage. Web Locks are required to coordinate active and closed-tab queues. Retries are capped per failure burst; returning online, editing or pressing Retry restarts them. An initial offline reload can still require session verification before private workspace data is shown. These changes have not yet been verified against the live development project.

## Dashboard lifecycle and timer verification

Start the localhost development server in Google-only test mode, sign in with a disposable account, and create a plan using real resources. Start the dashboard study timer, open a modal, and switch tabs rapidly several times. Confirm the dashboard, modal and scroll position remain in place. Minimize and restore the browser, navigate to a revision page and back, then refresh the dashboard. The timer should continue from its saved timestamp. Stop it and verify only one session was added.

Open Learning insights, choose a topic and start the focus timer. Navigate away and back, refresh, and confirm the elapsed time continues. Pause and resume it, then check the recorded sessions. Confirm that the other timer cannot start while one is running. Repeat while temporarily offline, and with a confirmed expired session using a disposable account. Timers are stored locally for the active account or guest, not synchronized across devices. They continue counting while running even if the page is not open, so pause or stop them when study ends. Browser storage is not encrypted.

## Local session recovery test

Use only a disposable account in the development Supabase project. Start the localhost development server with `THEMITEUS_LOCAL_AUTH_TEST=1`, sign in with Google, and create a clearly identifiable dummy task. Delete that disposable user in Supabase, then reopen `/dashboard` or `/dashboard/account`. A confirmed invalid session should be cleared and redirect to `/auth?session=expired`; the sign-in page should explain that the session ended. Sign in again and confirm the new account does not inherit the deleted account's local workspace. The old account's unsent local data remains under its former account identifier and is not imported automatically.

To test a temporary outage, sign in with another disposable account, interrupt network access, and verify that pending changes remain on the device and the application does not clear the session solely because of the outage. Restore connectivity and retry. Test a revoked session separately and verify there is no repeated redirect loop. Do not expose cookies or tokens when reporting a failure. Local browser storage is account-scoped but not encrypted; anyone with access to the same browser profile can inspect it.

## Phase 4.3.2 Google-only local testing

The application offers Google only in the explicitly enabled localhost development mode. Account and sync checks require a server-confirmed user, a confirmed account email, and a Google identity whose provider-supplied email matches and is marked verified. Existing identities are not changed, including any previously linked GitHub identity. Google sign-in may be denied if Supabase does not return the expected `identity_data.email_verified` field; verify this with a disposable account rather than weakening the check blindly.

**Required project configuration:** In the development Supabase dashboard, enable Google and disable GitHub, email/password and other sign-in providers under Authentication > Sign In / Providers. Disable **Allow manual linking** in Authentication settings. These are Supabase-side controls: hiding app buttons and checking a Google identity in application code do not prevent calls to public Supabase Auth endpoints. In particular, an existing user with both Google and GitHub identities could otherwise obtain a session via GitHub, and existing RLS policies do not check the provider used for that session. Review existing linked accounts separately; this code does not delete or unlink them. Keep production authentication disabled.

To test, run `$env:THEMITEUS_LOCAL_AUTH_TEST = '1'` followed by `npx --no-install next dev --hostname 127.0.0.1 --port 3000`. Visit `http://localhost:3000/auth`, sign in with a verified disposable Google account, then verify name edits, dashboard sync, tester history, guest access and switching tabs while a timer runs. GitHub and linking controls should be absent. Stop the server and run `Remove-Item Env:THEMITEUS_LOCAL_AUTH_TEST`. Test direct GitHub and manual-link attempts only after disabling them in Supabase; both should be rejected by Supabase. Never share credentials or access tokens.

## Earlier Phase 4.3.1 identity-policy blocker

Supabase Auth automatically links OAuth identities with the same verified email. The Before User Created hook applies to creation of a user, so it is not evidence that an identity addition to an existing user will be rejected. Removing app buttons does not disable public Supabase Auth endpoints. During Phase 4.3.1 both provider buttons were paused; Phase 4.3.2 restores Google only, subject to the configuration and limitations above.

The account sync document continues to preserve previously stored temporary data. New tester draft, session, browsing and SAT calculator changes remain device-local; they are not sent as new cloud changes. Previously cloud-stored values are not deleted. Independent practice history entries merge by stable attempt ID, while conflicting edits are preserved for review. Dashboard topic completion is dashboard learning data; merely opening a revision note does not save reading progress.

Status: **local development testing only; not production-ready**. OAuth and account synchronization are available only in the gated local development mode. The owner reports that both development migrations and the manual workspace RLS test have passed. Do not rerun those migrations.

## Proposed provider

Supabase Auth and Postgres fit the existing Next.js App Router/Vercel stack and offer a free tier. Confirm current quotas and pricing before launching. The project has `@supabase/supabase-js` and `@supabase/ssr` installed; follow their current Next.js server-side auth documentation.

## External setup once implementation is ready

1. The dedicated development project is already configured. Keep development and production separate, and review region, backups and project access controls before launch. Do not commit keys or connection strings.
2. Configure the application URL and an explicit callback allowlist. The implemented route is `/auth/callback` and accepts only the explicitly listed local and production origins.
3. Configure Google and any additional approved providers in Supabase and each provider's console. Only offer providers that have been enabled and successfully tested. Request only the minimum identity scopes; GitHub repository access is unnecessary. Configure Apple only if its enrollment and operational requirements are acceptable.
4. Email authentication and Resend are postponed. Do not enable or advertise them during this work.
5. Configure environment variables in Vercel and local development. A public project URL and publishable key are intended for browser use when protected by RLS. Any secret/service-role key must be server-only, never exposed through a `NEXT_PUBLIC_` variable or committed. Exact variable names must be defined with the implementation.
6. The existing migrations are already applied to development and the manual workspace RLS test has passed according to the owner. Further end-to-end tests of concurrent updates, revision conflicts and account deletion remain necessary; do not rerun migrations as part of these instructions.

## Required implementation before launch

- Use an established auth library and verified server-side identity for every protected operation. Implement PKCE/callback handling, safe same-origin return paths, secure session refresh, logout, provider linking, password recovery and clear failure states.
- Build a validated persistence layer and safe compare-and-swap writes using the `revision` column. Never use blind upserts. Resolve concurrent changes without losing edits, and retain pending changes on failed requests.
- Migrate guest data only after authentication and explicit confirmation on shared devices. `previewGuestMigration` reports conflicts but neither resolves nor persists them. Never clear local guest data until the account write is confirmed. Preserve original guest data if a migration is cancelled or fails.
- Scope cached state, unsent writes, preferences and tester history to the current account. Clear account-specific caches on logout and account switching. Do not automatically import one user's guest data into another account.
- Implement settings for profile, providers, preferences, export and deletion. A full deletion must remove the authentication identity as well as associated data, backups and third-party records under a documented retention policy; deleting a workspace row alone is not account deletion.
- Implement and test cross-device synchronization of workspace records, answers and preferences, including migration of the mark-scheme tester's separate local history and drafts.
- Design accessible English, Russian and Azerbaijani sign-in and account flows. Test keyboard navigation, small screens, loading, network errors, session expiry and each actually enabled provider.
- Obtain appropriate privacy and legal review for minors in the applicable jurisdictions, including age/consent obligations, privacy notices, data minimization, retention, parental rights and incident response. Do not infer a user's age or collect a date of birth without an established need.

## References

- https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs
- https://supabase.com/docs/guides/database/postgres/row-level-security
- https://supabase.com/docs/guides/auth/auth-identity-linking
- https://supabase.com/docs/guides/auth/auth-smtp
- https://supabase.com/docs/guides/auth/rate-limits
- https://supabase.com/docs/guides/auth/testing-auth-flows

## Phase 4 implementation status

A disabled-by-default OAuth foundation now exists at `/auth`, `/auth/callback`, `/account`, `/api/account`, and `proxy.ts`. It uses the Supabase SSR package, PKCE code exchange, verified user lookup, local session logout, and an allowlisted callback origin and return path. The interface supports Google and GitHub only. Email remains postponed.

**Production authentication is disabled.** The local OAuth test mode requires a development server, the server-only `THEMITEUS_LOCAL_AUTH_TEST=1` flag and the exact origin `http://localhost:3000`. The former `NEXT_PUBLIC_AUTH_ENABLED` flag no longer enables authentication. Dashboard data, tester history and account preferences use account-specific caches and the cloud workspace document. SAT calculator data, timers and temporary tester state remain local. Guest import requires an explicit action and retains the guest copy. Browser data is not encrypted and must not be treated as private from someone with access to the same browser profile. Account deletion requires the additional server-only configuration and live testing described above. Do not treat mock tests as live verification.

The callback permits only `http://localhost:3000` and `https://themiteus.study`; any other deployment origin requires an explicit code review and matching Supabase allowlist. Live OAuth tests require a reachable development project and authorized test users. Never place a service-role key in a browser environment variable. Review the feature flag, offline/network errors, session refresh, logout, account switches, conflict resolution and two-user RLS tests before enabling the UI or deploying.

## Manual development-only verification

1. In VS Code PowerShell, with `.env.local` pointing to **themiteus-prep-dev**, stop any existing development server, then run:

   ```powershell
   $env:THEMITEUS_LOCAL_AUTH_TEST = '1'
   npx --no-install next dev --hostname 127.0.0.1 --port 3000
   ```

   The explicit hostname binds the development server to loopback; do not expose it on a network or use a tunnel. Open `http://localhost:3000/auth`, select Google, and sign in using a disposable test account. Use the configured Google test users. Editing an account workspace can create a `learning_workspaces` row; do not use an account reserved for an empty-workspace test.
2. To stop the test, stop the development server with Ctrl+C and run `Remove-Item Env:THEMITEUS_LOCAL_AUTH_TEST`. Production builds do not enable this mode even if the flag is set. Email authentication remains postponed.
3. Both migrations and the manual RLS test have already been run successfully on **themiteus-prep-dev**. Do not rerun them. With two disposable accounts, use separate browser profiles and create distinct dummy dashboard tasks under each account. Sign out and back in to check that neither account shows the other's task and that signed-out guest data remains separate.
4. Test both provider buttons and automatic identity linking using the configured disposable accounts. Change the display name, sign out and sign back in through each linked provider, and confirm the edited name remains. Google requests its account chooser. GitHub may reuse the active GitHub browser session; switch accounts through GitHub if necessary. Verify account export only if the account intentionally has a saved cloud document. Do not use sensitive information in the shared browser profile.
5. In PowerShell, run the local mocked synchronization tests:

   ```powershell
   npx tsc app/lib/sync/cloud.ts app/lib/sync/guest.ts app/lib/sync/merge.ts --target es2022 --module commonjs --moduleResolution node --skipLibCheck --esModuleInterop --outDir "$env:TEMP\themiteus-sync-test"
   $env:THEMITEUS_SYNC_BUILD = "$env:TEMP\themiteus-sync-test"
   node --test tests/cloud-sync.test.mjs
   node --experimental-strip-types --test tests/data-scope.test.mjs tests/local-auth-mode.test.mjs tests/cloud-merge.test.mjs tests/auth-redirect.test.mjs tests/guest-migration.test.mjs tests/learning-data.test.mjs
   npx tsc app/lib/supabase/return-cookie.ts app/lib/supabase/redirect.ts --target es2022 --module commonjs --moduleResolution node --skipLibCheck --outDir "$env:TEMP\themiteus-auth-test"
   $env:THEMITEUS_AUTH_BUILD = "$env:TEMP\themiteus-auth-test"
   node --test tests/auth-cookie.test.mjs
   ```

6. These checks are prerequisites, not a release approval. Live two-account and cross-device testing and safe account deletion remain necessary. Local account data is unencrypted browser storage.

## Cross-browser synchronization test

Start the loopback development server as above. Use two different browsers or browser profiles on the same computer, both opening `http://localhost:3000` (do not use a tunnel). Use a disposable account that is not reserved for an empty-workspace RLS test.

1. Sign in to browser A, add a distinctive dummy task, complete a topic, and save a tester attempt. Wait for **Saved to cloud**. Open browser B, sign in to the same account, and verify those items appear. Change the theme or language in the dashboard and check it after reopening the dashboard in B.
2. Add a different task in B, wait for **Saved to cloud**, then return to A and reopen or refresh its dashboard. Verify both tasks remain. Open the tester in B and check the saved attempt.
3. In A, block network access after the dashboard has loaded, make an edit, and verify the status says it is waiting to sync. Restore access and wait for the saved status; refresh B to verify the edit. Do not clear browser data while a change is pending.
4. With the same account open in two tabs of the same browser, verify both can edit. The browser must support Web Locks. Concurrent edits to the same value require review and remain locally pending rather than being overwritten. Do not use irreplaceable data for this test.
5. Sign out, confirm guest work is unchanged, and sign in with a second disposable account. Confirm neither account's learning data appears under the other. Revisit A with the first account and verify its data is still present.

The synchronized keys cover the workspace (tasks, sessions, mistakes, subjects, exam dates and bookmarks), learning insights (topics, notes, goals and paper history), tester draft/history/session/browsing state, SAT calculator state, and account theme and language. The founder display order is a site presentation preference, not learning data. Existing account-prefixed browser data is imported into that same account cache; unscoped guest keys are not imported.
