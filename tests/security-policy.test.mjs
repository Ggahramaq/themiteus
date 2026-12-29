import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {enforcedBaselineContentSecurityPolicy as baseline, reportOnlyContentSecurityPolicy as policy} from "../app/lib/content-security-policy.ts";

test("CSP baseline is enforced and the broader policy remains report-only",()=>{
 const config=readFileSync(new URL("../next.config.ts",import.meta.url),"utf8");
 assert.match(config,/Content-Security-Policy-Report-Only/);
 assert.match(config,/key: "Content-Security-Policy"/);
 assert.match(baseline,/base-uri 'self'/);assert.match(baseline,/frame-ancestors 'self'/);assert.match(baseline,/object-src 'none'/);
 assert.match(policy,/frame-ancestors 'self'/);
 assert.match(policy,/https:\/\/plugin\.whydonate\.com/);
 assert.match(policy,/https:\/\/\*\.supabase\.co/);
 assert.match(policy,/object-src 'none'/);
 assert.match(readFileSync(new URL('../app/revision-notes/syllabus-page.tsx',import.meta.url),'utf8'),/<iframe/);
 assert.doesNotMatch(baseline,/frame-src|script-src|default-src/);
});

test("reviewed database migration protects RLS reads and definer-function writes",()=>{
 const sql=readFileSync(new URL("../supabase/migrations/202612290002_workspace_live_session_guard.sql",import.meta.url),"utf8");
 assert.match(sql,/join auth\.sessions s on s\.user_id = u\.id and s\.id = sid/);
 assert.match(sql,/auth\.identities/);assert.match(sql,/i\.provider = 'google'/);
 assert.match(sql,/as restrictive for select to authenticated/i);
 assert.match(sql,/before insert or update on public\.learning_workspaces/i);
 assert.match(sql,/new\.user_id is distinct from auth\.uid\(\)/i);
 assert.match(sql,/create schema themiteus_private/i);
 assert.match(sql,/revoke all on function themiteus_private\.workspace_session_allowed\(\)/i);
 assert.match(sql,/s\.not_after is null or s\.not_after > statement_timestamp\(\)/i);
 assert.match(sql,/claims -> 'amr'/i);
 assert.match(sql,/expiry::numeric <= extract\(epoch from statement_timestamp\(\)\)/i);
 assert.doesNotMatch(sql,/function public\.workspace_session_allowed/i);
 const rpc=sql.slice(sql.indexOf("create or replace function public.compare_and_set_learning_workspace"));
 assert.ok(rpc.indexOf("not themiteus_private.workspace_session_allowed()") < rpc.indexOf("if expected_revision is null"));
 assert.ok(rpc.indexOf("not themiteus_private.workspace_session_allowed()") < rpc.indexOf("return query"));
});

test("sensitive account routes require a server user and verified OAuth claims",()=>{
 for(const file of ["../app/api/account/route.ts","../app/api/account/export/route.ts","../app/lib/supabase/deletion-server.ts","../app/auth/callback/route.ts"]){
  const source=readFileSync(new URL(file,import.meta.url),"utf8");
  assert.match(source,/\.auth\.getUser\(\)/);assert.match(source,/\.auth\.getClaims\(\)/);assert.match(source,/hasOAuthSessionClaims/);
 }
 const recovery=readFileSync(new URL("../app/api/auth/recover/route.ts",import.meta.url),"utf8");
 assert.match(recovery,/headers\.get\("origin"\)/);assert.match(recovery,/sessionFingerprint/);
 assert.doesNotMatch(recovery,/learning_workspaces/);
});

test("rollback restores the old CAS and removes private guard objects",()=>{
 const rollback=readFileSync(new URL("../supabase/rollbacks/202612290002_workspace_live_session_guard.rollback.sql",import.meta.url),"utf8");
 const original=readFileSync(new URL("../supabase/migrations/202612270002_workspace_cas.sql",import.meta.url),"utf8");
 assert.match(rollback,/create or replace function public\.compare_and_set_learning_workspace/i);
 assert.match(rollback,/drop trigger guard_workspace_session_write/i);assert.match(rollback,/drop schema themiteus_private/i);
 const extract=text=>text.slice(text.indexOf("function public.compare_and_set_learning_workspace"),text.indexOf("drop trigger guard_workspace_session_write")<0?undefined:text.indexOf("drop trigger guard_workspace_session_write")).trim().replace(/\s+/g," ");
 assert.equal(extract(rollback),extract(original));
});
