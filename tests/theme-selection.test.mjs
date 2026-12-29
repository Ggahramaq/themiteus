import test from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import {createRequire} from "node:module";
const require=createRequire(import.meta.url),dir=process.env.THEMITEUS_SYNC_BUILD;
if(!dir)throw Error("Set THEMITEUS_SYNC_BUILD to compiled synchronization modules");
const browser=require(path.join(dir,"../supabase/browser.js"));
const scope=require(path.join(dir,"scope.js"));
const {persistThemeSelection}=require(path.join(dir,"theme-selection.js"));
const A="11111111-1111-4111-8111-111111111111",B="22222222-2222-4222-8222-222222222222";
function disk(){const map=new Map();return {get length(){return map.size;},key:i=>[...map.keys()][i]??null,getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),removeItem:k=>map.delete(k)};}
function setup(){
 const old={window:globalThis.window,localStorage:globalThis.localStorage,navigator:Object.getOwnPropertyDescriptor(globalThis,"navigator"),fetch:globalThis.fetch,browser:browser.createBrowserSupabase};
 const storage=disk();globalThis.localStorage=storage;globalThis.window={localStorage:storage,dispatchEvent:()=>true};Object.defineProperty(globalThis,"navigator",{configurable:true,value:{locks:{request:async(_name,callback)=>callback({})}}});scope.setDataScope({kind:"guest"});
 return {storage,restore(){scope.bindAccountAdapter(null);scope.setDataScope({kind:"guest"});browser.createBrowserSupabase=old.browser;globalThis.fetch=old.fetch;if(old.window===undefined)delete globalThis.window;else globalThis.window=old.window;if(old.localStorage===undefined)delete globalThis.localStorage;else globalThis.localStorage=old.localStorage;if(old.navigator)Object.defineProperty(globalThis,"navigator",old.navigator);else delete globalThis.navigator;}};
}
test("public-page theme changes synchronize to the verified account without changing guest preferences",async()=>{
 const env=setup();try{
  env.storage.setItem("themiteus-theme","light");let row=null;
  const user={id:A,email:"student@example.com",email_confirmed_at:"2026-01-01",identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:true}}]};
  browser.createBrowserSupabase=()=>({auth:{getUser:async()=>({data:{user},error:null}),getClaims:async()=>({data:{claims:{sub:A,role:"authenticated",session_id:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",amr:[{method:"oauth"}]}},error:null})},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:row,error:null})})})}),rpc:async(_name,args)=>{row={revision:args.expected_revision+1,data:args.document};return {data:[{written:true,revision:row.revision}],error:null};}});
  globalThis.fetch=async url=>url==="/api/auth/config"?{ok:true,json:async()=>({enabled:true})}:{ok:true,json:async()=>({status:"signed_in",id:A})};
  await persistThemeSelection("dark");assert.equal(row.data.preferences.theme,"dark");assert.equal(env.storage.getItem("themiteus-theme"),"light");
 }finally{env.restore();}
});
test("a guest theme remains local and an account change aborts the write",async()=>{
 const env=setup();try{
  globalThis.fetch=async url=>url==="/api/auth/config"?{ok:true,json:async()=>({enabled:true})}:{status:401,ok:false,json:async()=>({status:"signed_out"})};
  await persistThemeSelection("light");assert.equal(env.storage.getItem("themiteus-theme"),"light");
  let checks=0;const user={id:A,email:"student@example.com",email_confirmed_at:"2026-01-01",identities:[{provider:"google",identity_data:{email:"student@example.com",email_verified:true}}]};
  browser.createBrowserSupabase=()=>({auth:{getUser:async()=>({data:{user},error:null}),getClaims:async()=>({data:{claims:{sub:A,role:"authenticated",session_id:"aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",amr:[{method:"oauth"}]}},error:null})},from:()=>({select:()=>({eq:()=>({maybeSingle:async()=>({data:null,error:null})})})})});
  globalThis.fetch=async url=>url==="/api/auth/config"?{ok:true,json:async()=>({enabled:true})}:{ok:true,json:async()=>({status:"signed_in",id:++checks===1?A:B})};
  await assert.rejects(persistThemeSelection("dark"));assert.equal(env.storage.getItem("themiteus-theme"),"light");
  assert.equal([...Array(env.storage.length)].map((_,i)=>env.storage.key(i)).some(k=>k.includes(B)),false);
 }finally{env.restore();}
});
