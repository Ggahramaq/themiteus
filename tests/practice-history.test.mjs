import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url),dir=process.env.THEMITEUS_SYNC_BUILD;
if(!dir)throw Error("Set THEMITEUS_SYNC_BUILD to compiled synchronization modules");
const {normalizePracticeHistory}=require(path.join(dir,"practice-history.js"));
const {mergeThreeWay}=require(path.join(dir,"merge.js"));
const item={questionId:"question-1",answer:"A",completedAt:"2026-12-01T00:00:00Z"};
test("legacy attempts get deterministic IDs without losing repeated records",()=>{
 const input=[item,{...item},{...item,answer:"B"},{id:"existing",answer:"C"}],a=normalizePracticeHistory(input),b=normalizePracticeHistory(structuredClone(input));
 assert.deepEqual(a,b);assert.equal(a.length,4);assert.equal(new Set(a.map(x=>x.id)).size,4);assert.equal(a[3].id,"existing");assert.deepEqual(normalizePracticeHistory(a),a);assert.equal(input[0].id,undefined);
});
test("partially normalized duplicate attempts do not reuse an existing ID",()=>{
 const first=normalizePracticeHistory([item])[0];const result=normalizePracticeHistory([first,item]);assert.equal(new Set(result.map(x=>x.id)).size,2);assert.equal(result[0].id,first.id);
});
test("legacy and normalized history merge with independent additions without duplicates",()=>{
 const base={tester:{history:[item]}},local={tester:{history:[...normalizePracticeHistory([item]),{id:"local",answer:"L"}]}},remote={tester:{history:[item,{id:"remote",answer:"R"}]}};
 const result=mergeThreeWay(base,local,remote);assert.equal(result.conflicts.length,0);assert.equal(result.value.tester.history.length,3);assert.equal(new Set(result.value.tester.history.map(x=>x.id)).size,3);
});
test("independent edits to the same legacy attempt remain a conflict",()=>{
 const base={tester:{history:[item]}},local={tester:{history:normalizePracticeHistory([{...item,answer:"B"}])}},remote={tester:{history:[{...item,answer:"C"}]}};
 const result=mergeThreeWay(base,local,remote);assert.equal(result.conflicts.length,1);assert.equal(result.value.tester.history.length,1);
});
