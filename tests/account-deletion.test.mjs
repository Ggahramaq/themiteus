import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {executeVerifiedDeletion,issueDeletionChallenge,validChallengeId,validCode,validDeletionRequest,validDeletionEmailConfig} from "../app/lib/supabase/deletion-policy.ts";
import {clearDeletedAccount,deletionMarker} from "../app/lib/sync/account-deletion.ts";
import {hashDeletionValue} from "../app/lib/supabase/deletion-hash.ts";

const A="11111111-1111-4111-8111-111111111111",B="22222222-2222-4222-8222-222222222222";
const identity={uid:A,session:"session-one",email:"student@example.com"};
const id="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
test("email sending stays unavailable without explicit tracking-disabled attestation",()=>{assert.equal(validDeletionEmailConfig("fake","hello@example.test",undefined),false);assert.equal(validDeletionEmailConfig("fake","hello@example.test","0"),false);assert.equal(validDeletionEmailConfig("fake","hello@example.test\nBcc:other","1"),false);assert.equal(validDeletionEmailConfig("fake","hello@example.test","1"),true);});
test("keyed code hashes are bound to account, session, email and challenge",()=>{const key="test-only-key",hash=hashDeletionValue(key,"deletion-code-v1",identity,id,"000042");assert.match(hash,/^[0-9a-f]{64}$/);for(const changed of [{...identity,uid:B},{...identity,session:"other"},{...identity,email:"other@example.com"}])assert.notEqual(hash,hashDeletionValue(key,"deletion-code-v1",changed,id,"000042"));assert.notEqual(hash,hashDeletionValue(key,"deletion-code-v1",identity,id,"000043"));assert.notEqual(hash,hashDeletionValue(key,"deletion-code-v1",identity,"bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb","000042"));assert.notEqual(hash,hashDeletionValue("other-test-key","deletion-code-v1",identity,id,"000042"));assert.notEqual(hash,hashDeletionValue(key,"deletion-email-v1",identity,id,"000042"));});
test("rejects cross-origin, missing-origin, invalid challenge IDs and malformed codes",()=>{
 const origin="http://localhost:3000";assert.equal(validDeletionRequest(origin,origin,"application/json; charset=utf-8"),true);
 for(const [header,type] of [["https://evil.example","application/json"],[null,"application/json"],[origin,"text/plain"]])assert.equal(validDeletionRequest(origin,header,type),false);
 assert.equal(validChallengeId(id),true);assert.equal(validChallengeId("not-an-id"),false);for(const code of ["12345","1234567","a23456",123456])assert.equal(validCode(code),false);assert.equal(validCode("000042"),true);
});
test("delivery is activated only after success and failures never expose message details",async()=>{
 const events=[];const deps={reserve:async()=>({status:"reserved",retryAfter:60}),send:async()=>{events.push("send")},finish:async delivered=>{events.push(delivered);return delivered}};
 assert.deepEqual(await issueDeletionChallenge(deps),{status:"sent",retryAfter:60});assert.deepEqual(events,["send",true]);
 events.length=0;deps.send=async()=>{throw Error("secret code or credential")};await assert.rejects(issueDeletionChallenge(deps),error=>error.message==="Delivery unavailable");assert.deepEqual(events,[false]);
 deps.send=async()=>{};deps.finish=async()=>false;await assert.rejects(issueDeletionChallenge(deps),error=>error.message==="Delivery unavailable");
});
test("rate-limited email requests do not send a message",async()=>{let sent=false;const result=await issueDeletionChallenge({reserve:async()=>({status:"limited",retryAfter:45}),send:async()=>{sent=true},finish:async()=>true});assert.deepEqual(result,{status:"limited",retryAfter:45});assert.equal(sent,false);});
test("valid code is consumed once; simultaneous replay never deletes twice",async()=>{
 let state="sent",removed=0;const deps={consume:async()=>{if(state!=="sent")return "invalid";state="consumed";return "consumed"},identity:async()=>identity,remove:async uid=>{assert.equal(uid,A);removed++}};
 const outcomes=await Promise.all([executeVerifiedDeletion(identity,deps),executeVerifiedDeletion(identity,deps)]);assert.deepEqual(outcomes.sort(),["deleted","invalid"]);assert.equal(removed,1);
});
test("invalid, expired and locked codes never delete; unknown responses fail closed",async()=>{
 for(const value of ["invalid","expired","locked","unexpected"]){let removed=false;const run=executeVerifiedDeletion(identity,{consume:async()=>value,identity:async()=>identity,remove:async()=>{removed=true}});if(value==="unexpected")await assert.rejects(run);else assert.equal(await run,value);assert.equal(removed,false);}
});
test("account, session or email switch and failed admin deletion do not report success",async()=>{
 for(const changed of [{...identity,uid:B},{...identity,session:"other"},{...identity,email:"other@example.com"}]){let removed=false;await assert.rejects(executeVerifiedDeletion(identity,{consume:async()=>"consumed",identity:async()=>changed,remove:async()=>{removed=true}}));assert.equal(removed,false);}
 await assert.rejects(executeVerifiedDeletion(identity,{consume:async()=>"consumed",identity:async()=>identity,remove:async()=>{throw Error("network")}}));
});
test("migration restricts access and serializes verification in the database",()=>{const sql=readFileSync("supabase/migrations/202612290001_account_deletion_codes.sql","utf8");assert.match(sql,/for update/g);assert.match(sql,/revoke all on table public\.account_deletion_challenges from public, anon, authenticated, service_role/i);assert.match(sql,/grant execute on function public\.consume_account_deletion_challenge\(uuid,uuid,uuid,text,text\) to service_role/i);assert.match(sql,/attempts\+1>=5/);assert.match(sql,/state='consumed',code_hash=null/);});
function storage(){const map=new Map();return {get length(){return map.size;},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};}
test("local cleanup preserves guest data and other accounts while leaving a tombstone",()=>{const disk=storage(),session=storage();for(const key of [`themiteus-account-v1:${A}`,`themiteus-user:${A}:themiteus-focus-timer-v1`,`themiteus-account-v1:${B}`,"themiteus-learning-workspace-v1"])disk.setItem(key,"saved");session.setItem(`themiteus-import-skip:${A}`,"1");clearDeletedAccount(disk,A,session);assert.equal(disk.getItem(deletionMarker(A)),"1");assert.equal(disk.getItem(`themiteus-account-v1:${A}`),null);assert.equal(session.getItem(`themiteus-import-skip:${A}`),null);assert.equal(disk.getItem(`themiteus-account-v1:${B}`),"saved");assert.equal(disk.getItem("themiteus-learning-workspace-v1"),"saved");});
