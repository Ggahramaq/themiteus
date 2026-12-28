import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("tab visibility does not pause either dashboard timer or restart the session boundary",()=>{
 const dashboard=readFileSync(new URL("../app/dashboard/student-dashboard.tsx",import.meta.url),"utf8");
 const insights=readFileSync(new URL("../app/dashboard/learning-insights.tsx",import.meta.url),"utf8");
 const boundary=readFileSync(new URL("../app/lib/sync/scope-boundary.tsx",import.meta.url),"utf8");
 assert.doesNotMatch(dashboard,/document\.addEventListener\("visibilitychange"/);
 assert.doesNotMatch(insights,/document\.addEventListener\("visibilitychange"/);
 assert.match(boundary,/const onVisible=\(\)=>\{if\(document\.visibilityState==="visible" && Date\.now\(\)-lastCheck>15000\)run\(\);\}/);
});
