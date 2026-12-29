import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { createRequire } from "node:module";
const require=createRequire(import.meta.url),dir=process.env.THEMITEUS_SYNC_BUILD;
if(!dir)throw Error("Set THEMITEUS_SYNC_BUILD to compiled synchronization modules");
const {mergeThreeWay}=require(path.join(dir,"merge.js"));
test("merges non-overlapping edits",()=>{const result=mergeThreeWay({a:1,b:1},{a:2,b:1},{a:1,b:2});assert.deepEqual(result,{value:{a:2,b:2},conflicts:[]});});
test("does not silently lose conflicting edits",()=>{const result=mergeThreeWay({note:"a"},{note:"local"},{note:"remote"});assert.equal(result.value.note,"local");assert.equal(result.conflicts.length,1);assert.equal(result.conflicts[0].remote,"remote");});
test("concurrent array edits need a decision",()=>{assert.equal(mergeThreeWay({x:[]},{x:[1]},{x:[2]}).conflicts[0].path,"/x");});
test("preserves deletions and flags delete versus edit",()=>{assert.deepEqual(mergeThreeWay({a:1,b:1},{b:1},{a:1,b:2}),{value:{b:2},conflicts:[]});assert.equal(mergeThreeWay({a:1},{},{a:2}).conflicts.length,1);});
test("stable task identifiers merge independent additions and retain conflicts",()=>{
 const base={workspace:{tasks:[{id:"old",title:"Original"}]}};
 const local={workspace:{tasks:[{id:"old",title:"Local"},{id:"a",title:"A"}]}};
 const remote={workspace:{tasks:[{id:"old",title:"Cloud"},{id:"b",title:"B"}]}};
 const first=mergeThreeWay(base,local,remote);assert.equal(first.conflicts.length,1);
 const resolved=mergeThreeWay(base,local,remote,"",{[first.conflicts[0].path]:"remote"});assert.equal(resolved.conflicts.length,0);
 assert.deepEqual(new Set(resolved.value.workspace.tasks.map(item=>item.id)),new Set(["old","a","b"]));assert.equal(resolved.value.workspace.tasks.find(item=>item.id==="old").title,"Cloud");
});
