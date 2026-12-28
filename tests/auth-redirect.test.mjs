import assert from "node:assert/strict";
import test from "node:test";
import { safeReturnPath } from "../app/lib/supabase/redirect.ts";
test("returns valid local destinations", () => { assert.equal(safeReturnPath("/dashboard?section=plan"),"/dashboard?section=plan"); assert.equal(safeReturnPath("/account"),"/account"); });
test("rejects external destinations and obfuscated separators", () => { for(const value of [null,"https://example.com","//example.com","/\\example.com","/%2f%2fexample.com","/%5cexample.com","/%0aexample.com","/%zz"]) assert.equal(safeReturnPath(value),"/dashboard"); });
