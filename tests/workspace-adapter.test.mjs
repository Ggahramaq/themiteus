import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
const dir = process.env.THEMITEUS_SYNC_BUILD;
if (!dir) throw Error("Set THEMITEUS_SYNC_BUILD to the compiled synchronization modules");
const { accountAdapter, synchronizedKeys } = require(path.join(dir,"workspace-adapter.js"));
const { syncAccount } = require(path.join(dir,"cloud.js"));
const { clearDeletedAccount } = require(path.join(dir,"account-deletion.js"));
const A="11111111-1111-4111-8111-111111111111", B="22222222-2222-4222-8222-222222222222";
const storage=()=>{const values=new Map();return {getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)}};
function gateway(){const rows=new Map();return {rows,async read(id){return rows.get(id)??null},async compareAndSet(id,rev,data){const old=rows.get(id);if((old?.revision??-1)!==rev)return {written:false,revision:old?.revision??null};const row={revision:rev+1,data:structuredClone(data)};rows.set(id,row);return {written:true,revision:row.revision}}};}
test("deleted-account tombstones block late synchronized and timer writes",async()=>{
 const values=new Map(),disk={get length(){return values.size},key:i=>[...values.keys()][i]??null,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const a=accountAdapter(disk,()=>{}),cloud=gateway();await a.initialize(A,cloud);const copy=a.copies.load(A);clearDeletedAccount(disk,A);
 assert.throws(()=>a.copies.save(A,copy));assert.throws(()=>a.set(A,"themiteus-focus-timer-v1",'{}'));assert.equal(disk.getItem(`themiteus-account-v1:${A}`),null);
});
test("a deletion racing with a pending cache write removes that late write",async()=>{
 const values=new Map(),disk={get length(){return values.size},key:i=>[...values.keys()][i]??null,getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v),removeItem:k=>values.delete(k)};
 const a=accountAdapter(disk,()=>{});await a.initialize(A,gateway());const copy=a.copies.load(A),original=disk.setItem;
 disk.setItem=(key,value)=>{original(key,value);if(key===`themiteus-account-v1:${A}`)original(`themiteus-deleted-account:${A}`,"1")};
 assert.throws(()=>a.copies.save(A,copy));assert.equal(disk.getItem(`themiteus-account-v1:${A}`),null);
});
test("all learning paths synchronize, restore and stay account scoped",async()=>{
 const cloud=gateway(), disk=storage();let notifications=0;const one=accountAdapter(disk,()=>notifications++);
 disk.setItem("themiteus-learning-workspace-v1",JSON.stringify({privateGuest:true}));
 await one.initialize(A,cloud);assert.equal(one.get(A,"themiteus-learning-workspace-v1"),null);
 for(const key of synchronizedKeys){const raw=key==="themiteus-theme"?"dark":key==="themiteus-language"?"ru":key==="themiteus-mark-scheme-browsing-v1"?"true":JSON.stringify(key.includes("history")?[{id:"one"}]:{key});one.set(A,key,raw);}
 assert.equal(notifications,synchronizedKeys.length);assert.equal((await syncAccount(A,one.copies,cloud)).status,"synced");
 const second=accountAdapter(storage(),()=>{});await second.initialize(A,cloud);
 for(const key of synchronizedKeys)assert.equal(second.get(A,key),one.get(A,key),key);
 await second.initialize(B,cloud);assert.equal(second.get(B,"themiteus-learning-workspace-v1"),null);
 assert.equal(disk.getItem("themiteus-learning-workspace-v1"),JSON.stringify({privateGuest:true}));
});
test("failed writes retain dirty data and retry restores it",async()=>{
 const cloud=gateway(), disk=storage(), one=accountAdapter(disk,()=>{});await one.initialize(A,cloud);
 one.set(A,"themiteus-learning-workspace-v1",'{"tasks":[{"id":"a"}]}');
 await assert.rejects(syncAccount(A,one.copies,{...cloud,compareAndSet:async()=>{throw Error("offline")}}));
 assert.equal(one.copies.load(A).dirty,true);assert.equal((await syncAccount(A,one.copies,cloud)).status,"synced");
 const two=accountAdapter(storage(),()=>{});await two.initialize(A,cloud);assert.equal(two.get(A,"themiteus-learning-workspace-v1"),'{"tasks":[{"id":"a"}]}');
});
test("concurrent edits to the same value remain local as conflicts",async()=>{
 const cloud=gateway(), a=accountAdapter(storage(),()=>{});await a.initialize(A,cloud);a.set(A,"themiteus-learning-workspace-v1",'{"tasks":[{"id":"same","title":"original"}]}');await syncAccount(A,a.copies,cloud);
 const b=accountAdapter(storage(),()=>{});await b.initialize(A,cloud);a.set(A,"themiteus-learning-workspace-v1",'{"tasks":[{"id":"same","title":"a"}]}');b.set(A,"themiteus-learning-workspace-v1",'{"tasks":[{"id":"same","title":"b"}]}');
 await syncAccount(A,a.copies,cloud);assert.equal((await syncAccount(A,b.copies,cloud)).status,"conflict");assert.match(b.get(A,"themiteus-learning-workspace-v1"),/"b"/);assert.match(JSON.stringify(cloud.rows.get(A)),/"a"/);
});
test("independent practice attempts merge without overwriting either device",async()=>{
 const cloud=gateway(),a=accountAdapter(storage(),()=>{});await a.initialize(A,cloud);a.set(A,"themiteus-mark-scheme-history-v1","[]");await syncAccount(A,a.copies,cloud);
 const b=accountAdapter(storage(),()=>{});await b.initialize(A,cloud);a.set(A,"themiteus-mark-scheme-history-v1",JSON.stringify([{id:"attempt-a",answer:"A"}]));b.set(A,"themiteus-mark-scheme-history-v1",JSON.stringify([{id:"attempt-b",answer:"B"}]));
 await syncAccount(A,a.copies,cloud);assert.equal((await syncAccount(A,b.copies,cloud)).status,"synced");const attempts=cloud.rows.get(A).data.tester.history;assert.deepEqual(new Set(attempts.map(x=>x.id)),new Set(["attempt-a","attempt-b"]));
});
test("temporary tester and calculator values stay local and old cloud data is preserved",async()=>{
 const cloud=gateway(),disk=storage(),a=accountAdapter(disk,()=>{});await a.initialize(A,cloud);a.set(A,"themiteus-mark-scheme-draft-v1",'{"answer":"private"}');a.set(A,"themiteus-sat-calculator-v1",'{"score":1000}');assert.equal(a.copies.load(A).dirty,false);assert.equal(cloud.rows.size,0);assert.match(a.get(A,"themiteus-mark-scheme-draft-v1"),/private/);
});
test("cloud preferences restore without importing guest browser defaults",async()=>{
 const cloud=gateway(),a=accountAdapter(storage(),()=>{});await a.initialize(A,cloud);a.set(A,"themiteus-theme","dark");a.set(A,"themiteus-language","az");await syncAccount(A,a.copies,cloud);
 const disk=storage();disk.setItem("themiteus-theme","light");disk.setItem("themiteus-language","ru");const b=accountAdapter(disk,()=>{});await b.initialize(A,cloud);assert.equal(b.get(A,"themiteus-theme"),"dark");assert.equal(b.get(A,"themiteus-language"),"az");assert.equal(b.copies.load(A).dirty,false);assert.equal(disk.getItem("themiteus-theme"),"light");
 b.set(A,"themiteus-language","en");await syncAccount(A,b.copies,cloud);await syncAccount(A,a.copies,cloud);assert.equal(a.get(A,"themiteus-language"),"en");
});
test("explicit theme choices persist in the account queue and synchronize",async()=>{
 const cloud=gateway(),disk=storage(),a=accountAdapter(disk,()=>{});await a.initialize(A,cloud);
 a.set(A,"themiteus-theme","dark");assert.equal(a.copies.load(A).data.preferences.theme,"dark");assert.equal(a.copies.load(A).dirty,true);
 await syncAccount(A,a.copies,cloud);assert.equal(cloud.rows.get(A).data.preferences.theme,"dark");
 const b=accountAdapter(storage(),()=>{});await b.initialize(A,cloud);assert.equal(b.get(A,"themiteus-theme"),"dark");
 b.set(A,"themiteus-theme","light");await syncAccount(A,b.copies,cloud);await syncAccount(A,a.copies,cloud);assert.equal(a.get(A,"themiteus-theme"),"light");
});
test("legacy cloud practice history is normalized and saved without losing duplicates",async()=>{
 const cloud=gateway(),record={questionId:"one",answer:"A",completedAt:"2026-01-01T00:00:00Z"};
 cloud.rows.set(A,{revision:0,data:{schemaVersion:1,workspace:{},insights:{},preferences:{},tester:{history:[record,record]}}});
 const a=accountAdapter(storage(),()=>{});await a.initialize(A,cloud);const local=JSON.parse(a.get(A,"themiteus-mark-scheme-history-v1"));
 assert.equal(local.length,2);assert.equal(new Set(local.map(x=>x.id)).size,2);assert.equal(a.copies.load(A).dirty,true);
 assert.equal((await syncAccount(A,a.copies,cloud)).status,"synced");assert.deepEqual(cloud.rows.get(A).data.tester.history,local);
 const b=accountAdapter(storage(),()=>{});await b.initialize(A,cloud);assert.deepEqual(JSON.parse(b.get(A,"themiteus-mark-scheme-history-v1")),local);assert.equal(b.copies.load(A).dirty,false);
});
test("different edits to one attempt remain a conflict",async()=>{
 const cloud=gateway(),a=accountAdapter(storage(),()=>{});await a.initialize(A,cloud);a.set(A,"themiteus-mark-scheme-history-v1",JSON.stringify([{id:"same",answer:"original"}]));await syncAccount(A,a.copies,cloud);
 const b=accountAdapter(storage(),()=>{});await b.initialize(A,cloud);a.set(A,"themiteus-mark-scheme-history-v1",JSON.stringify([{id:"same",answer:"one"}]));b.set(A,"themiteus-mark-scheme-history-v1",JSON.stringify([{id:"same",answer:"two"}]));await syncAccount(A,a.copies,cloud);assert.equal((await syncAccount(A,b.copies,cloud)).status,"conflict");assert.match(b.get(A,"themiteus-mark-scheme-history-v1"),/two/);
});
test("two tab-owned queues retain and merge independent planned sessions",async()=>{
 const cloud=gateway(),disk=storage(),slot1="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",slot2="bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
 const a=accountAdapter(disk,()=>{},slot1),b=accountAdapter(disk,()=>{},slot2);await a.initialize(A,cloud);await b.initialize(A,cloud);
 a.set(A,"themiteus-learning-workspace-v1",JSON.stringify({version:1,tasks:[{id:"one",title:"A"}]}));b.set(A,"themiteus-learning-workspace-v1",JSON.stringify({version:1,tasks:[{id:"two",title:"B"}]}));
 assert.equal((await syncAccount(A,a.copies,cloud)).status,"synced");assert.equal((await syncAccount(A,b.copies,cloud)).status,"synced");
 assert.deepEqual(new Set(cloud.rows.get(A).data.workspace.tasks.map(task=>task.id)),new Set(["one","two"]));assert.notEqual(a.copies.load(A),b.copies.load(A));
});
test("tab queues are account scoped and retain unsent edits on failure",async()=>{
 const disk=storage(),cloud=gateway(),slot="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",a=accountAdapter(disk,()=>{},slot);await a.initialize(A,cloud);await a.initialize(B,cloud);
 a.set(A,"themiteus-learning-workspace-v1",'{"tasks":[{"id":"private"}]}');await assert.rejects(syncAccount(A,a.copies,{...cloud,read:async()=>{throw Error("offline")}}));
 const reopened=accountAdapter(disk,()=>{},slot);assert.equal(reopened.copies.load(A).dirty,true);assert.equal(reopened.get(B,"themiteus-learning-workspace-v1"),null);
});
