import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const dir = process.env.THEMITEUS_SYNC_BUILD;
if (!dir) throw Error("Set THEMITEUS_SYNC_BUILD to compiled synchronization modules");
const { exportLocalAccountData } = require(path.join(dir,"account-export.js"));
const { createAccountStorage } = require(path.join(dir,"cloud.js"));
const A="11111111-1111-4111-8111-111111111111", B="22222222-2222-4222-8222-222222222222", SLOT="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
function storage(){const values=new Map();return {get length(){return values.size;},key:i=>[...values.keys()][i]??null,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};}
const copy=owner=>({version:1,owner,baseRevision:-1,base:null,dirty:true,data:{schemaVersion:1,workspace:{tasks:[{id:"one"}]},insights:{},preferences:{},tester:{}}});
test("export includes only the verified owner's pending queues and timers",()=>{
 const disk=storage();createAccountStorage(disk,SLOT).save(A,copy(A));createAccountStorage(disk,SLOT).save(B,copy(B));
 disk.setItem(`themiteus-user:${A}:themiteus-study-timer-v1`,'{"elapsed":12}');disk.setItem(`themiteus-user:${B}:themiteus-study-timer-v1`,'{"secret":"other"}');disk.setItem("themiteus-learning-workspace-v1",'{"secret":"guest"}');disk.setItem("sb-project-auth-token","secret-token");
 const result=exportLocalAccountData(disk,A);assert.equal(result.pending.length,1);assert.equal(result.pending[0].workspace.workspace.tasks[0].id,"one");assert.equal(result.timers["themiteus-study-timer-v1"].elapsed,12);assert.doesNotMatch(JSON.stringify(result),/other|guest|secret-token/);
});
test("export refuses malformed owner queues and invalid account identifiers",()=>{
 const disk=storage();disk.setItem(`themiteus-account-v1:${A}:${SLOT}`,'{"owner":"wrong"}');assert.throws(()=>exportLocalAccountData(disk,A));assert.throws(()=>exportLocalAccountData(disk,"../other"));
});
test("the active account copy exports its selected theme even before cloud synchronization",()=>{
 const disk=storage(), saved=copy(A);saved.data.preferences={theme:"dark",language:"az"};createAccountStorage(disk,SLOT).save(A,saved);
 const result=exportLocalAccountData(disk,A,SLOT);assert.deepEqual(result.current.workspace.preferences,{theme:"dark",language:"az"});assert.equal(result.current.dirty,true);
});
test("export normalizes legacy attempts in the copy without changing saved records",()=>{
 const disk=storage(),saved=copy(A);saved.data.tester.history=[{questionId:"one",completedAt:"2026-01-01T00:00:00Z",answer:"A"}];createAccountStorage(disk,SLOT).save(A,saved);
 const result=exportLocalAccountData(disk,A,SLOT);assert.match(result.pending[0].workspace.tester.history[0].id,/^legacy-v1-/);assert.equal(createAccountStorage(disk,SLOT).load(A).data.tester.history[0].id,undefined);
});
