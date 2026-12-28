import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import path from "node:path";
const require=createRequire(import.meta.url),dir=process.env.THEMITEUS_RECOVERY_BUILD;
if(!dir)throw Error("Set THEMITEUS_RECOVERY_BUILD to the compiled recovery modules");
const {isInvalidSessionError,authStorageKey,isSessionCookie,priorSessionKey}=require(path.join(dir,"session-recovery.js"));
const {sessionCookies,sessionFingerprint}=require(path.join(dir,"session-cookies.js"));
const {recoverInvalidSession,markSessionActive,hadPriorSession,noteExistingSessionCookie}=require(path.join(dir,"recover-client.js"));
function memory(){const m=new Map();return {get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}}
test("deleted users, revoked sessions and invalid refresh tokens are definitive",()=>{
 for(const code of ["user_not_found","session_not_found","session_expired","refresh_token_not_found","refresh_token_already_used","bad_jwt"])assert.equal(isInvalidSessionError({code,status:401}),true,code);
 assert.equal(isInvalidSessionError({name:"AuthSessionMissingError"},true),true);
 assert.equal(isInvalidSessionError({name:"AuthSessionMissingError"},false),false);
});
test("network, rate limits, unknown errors and refresh conflicts do not clear sessions",()=>{
 for(const error of [{name:"AuthRetryableFetchError",status:0},{status:503,code:"session_not_found"},{status:429,code:"user_not_found"},{status:409,code:"conflict"},{status:401,code:"invalid_api_key"}])assert.equal(isInvalidSessionError(error,true),false);
});
test("cookie cleanup is scoped to the exact project and detects a replacement session",()=>{
 const url="https://example.supabase.co",key=authStorageKey(url);
 const old=[{name:key+".0",value:"old"},{name:key+".1",value:"old2"},{name:key+"-code-verifier",value:"flow"},{name:"sb-other-auth-token",value:"other"}];
 assert.deepEqual(sessionCookies(old,url).map(c=>c.name),[key+".0",key+".1"]);
 assert.equal(isSessionCookie(key+".x",key),false);
 assert.notEqual(sessionFingerprint(old,url),sessionFingerprint([{name:key+".0",value:"new"}],url));
});
test("cleanup preserves account copies and guest progress even if remote logout is unavailable",async()=>{
 const oldWindow=globalThis.window,oldFetch=globalThis.fetch,oldUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;const local=memory(),session=memory();
 globalThis.window={localStorage:local,sessionStorage:session};globalThis.sessionStorage=session;process.env.NEXT_PUBLIC_SUPABASE_URL="https://example.supabase.co";
 try{const key=authStorageKey(process.env.NEXT_PUBLIC_SUPABASE_URL);local.setItem(key,"expired");local.setItem("themiteus-account-v1:old-owner","pending");local.setItem("themiteus-learning-workspace-v1","guest");markSessionActive();assert.equal(hadPriorSession(),true);globalThis.fetch=async()=>({status:200,ok:true});assert.equal(await recoverInvalidSession("abc"),"cleared");assert.equal(local.getItem(key),null);assert.equal(local.getItem("themiteus-account-v1:old-owner"),"pending");assert.equal(local.getItem("themiteus-learning-workspace-v1"),"guest");assert.equal(session.getItem(priorSessionKey),null);}finally{globalThis.window=oldWindow;globalThis.fetch=oldFetch;delete globalThis.sessionStorage;if(oldUrl===undefined)delete process.env.NEXT_PUBLIC_SUPABASE_URL;else process.env.NEXT_PUBLIC_SUPABASE_URL=oldUrl;}
});
test("replacement sessions and temporary failures do not remove credentials",async()=>{
 const oldWindow=globalThis.window,oldFetch=globalThis.fetch,oldUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;const local=memory(),session=memory();globalThis.window={localStorage:local,sessionStorage:session};globalThis.sessionStorage=session;process.env.NEXT_PUBLIC_SUPABASE_URL="https://example.supabase.co";
 try{const key=authStorageKey(process.env.NEXT_PUBLIC_SUPABASE_URL);local.setItem(key,"new-session");globalThis.fetch=async()=>({status:409,ok:false});assert.equal(await recoverInvalidSession("old"),"changed");assert.equal(local.getItem(key),"new-session");globalThis.fetch=async()=>{throw Error("offline")};assert.equal(await recoverInvalidSession("old"),"failed");assert.equal(local.getItem(key),"new-session");}finally{globalThis.window=oldWindow;globalThis.fetch=oldFetch;delete globalThis.sessionStorage;if(oldUrl===undefined)delete process.env.NEXT_PUBLIC_SUPABASE_URL;else process.env.NEXT_PUBLIC_SUPABASE_URL=oldUrl;}
});
test("an existing cookie is noticed before an SDK can discard an expired session",()=>{
 const oldDocument=globalThis.document,oldSession=globalThis.sessionStorage,oldUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;const session=memory();globalThis.sessionStorage=session;process.env.NEXT_PUBLIC_SUPABASE_URL="https://example.supabase.co";
 try{globalThis.document={cookie:"other=1; sb-example-auth-token.0=expired"};noteExistingSessionCookie();assert.equal(hadPriorSession(),true);session.removeItem(priorSessionKey);globalThis.document={cookie:"sb-other-auth-token=other"};noteExistingSessionCookie();assert.equal(hadPriorSession(),false);}finally{if(oldDocument===undefined)delete globalThis.document;else globalThis.document=oldDocument;if(oldSession===undefined)delete globalThis.sessionStorage;else globalThis.sessionStorage=oldSession;if(oldUrl===undefined)delete process.env.NEXT_PUBLIC_SUPABASE_URL;else process.env.NEXT_PUBLIC_SUPABASE_URL=oldUrl;}
});
