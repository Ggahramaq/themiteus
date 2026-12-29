import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { authMayBeAvailable, isAuthEnabled, isLocalAuthTest } from "../app/lib/supabase/local-mode.ts";
test("localhost authentication requires a separate nonproduction project",()=>{
 const values={NODE_ENV:'development',THEMITEUS_LOCAL_AUTH_TEST:'1',THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF:'aaaaaaaaaaaaaaaaaaaa',THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF:'bbbbbbbbbbbbbbbbbbbb',NEXT_PUBLIC_SUPABASE_URL:'https://bbbbbbbbbbbbbbbbbbbb.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_mock'};const old=Object.fromEntries(Object.keys(values).map(k=>[k,process.env[k]]));
 try{Object.assign(process.env,values);assert.equal(isLocalAuthTest('http://localhost:3000'),true);assert.equal(isLocalAuthTest('http://127.0.0.1:3000'),false);delete process.env.THEMITEUS_LOCAL_AUTH_TEST;assert.equal(isLocalAuthTest('http://localhost:3000'),false);process.env.THEMITEUS_LOCAL_AUTH_TEST='1';process.env.NEXT_PUBLIC_SUPABASE_URL='https://aaaaaaaaaaaaaaaaaaaa.supabase.co';assert.equal(isLocalAuthTest('http://localhost:3000'),false);process.env.NEXT_PUBLIC_SUPABASE_URL=values.NEXT_PUBLIC_SUPABASE_URL;process.env.THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF=values.THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF;assert.equal(isLocalAuthTest('http://localhost:3000'),false);delete process.env.THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF;assert.equal(isLocalAuthTest('http://localhost:3000'),false);}finally{for(const [key,value] of Object.entries(old)){if(value===undefined)delete process.env[key];else process.env[key]=value;}}
});

test("production auth is opt-in, production-only, exact-origin and isolated",()=>{
 const values={NODE_ENV:'production',VERCEL_ENV:'production',THEMITEUS_PRODUCTION_AUTH_ENABLED:'1',THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF:'aaaaaaaaaaaaaaaaaaaa',THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF:'bbbbbbbbbbbbbbbbbbbb',NEXT_PUBLIC_SUPABASE_URL:'https://aaaaaaaaaaaaaaaaaaaa.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_mock',SUPABASE_SECRET_KEY:'sb_secret_mock',DELETION_AUTH_SECRET:'x'.repeat(43),RESEND_API_KEY:'mock',RESEND_FROM_EMAIL:'test@example.invalid',RESEND_TRACKING_DISABLED:'1'};
 const previous=Object.fromEntries(Object.keys(values).map(k=>[k,process.env[k]]));
 try{Object.assign(process.env,values);assert.equal(isAuthEnabled('https://themiteus.study'),true);assert.equal(authMayBeAvailable(),true);for(const origin of ['http://themiteus.study','https://www.themiteus.study','https://preview.vercel.app','http://localhost:3000','https://themiteus.study.evil.example'])assert.equal(isAuthEnabled(origin),false);
 for(const [key,bad] of [['THEMITEUS_PRODUCTION_AUTH_ENABLED','0'],['VERCEL_ENV','preview'],['NODE_ENV','development'],['THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF',values.THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF],['NEXT_PUBLIC_SUPABASE_URL','https://other.supabase.co'],['NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY','sb_secret_mock'],['SUPABASE_SECRET_KEY',''],['DELETION_AUTH_SECRET','short'],['RESEND_TRACKING_DISABLED','0']]){process.env[key]=bad;assert.equal(isAuthEnabled('https://themiteus.study'),false,key);process.env[key]=values[key];}
 }finally{for(const [key,value] of Object.entries(previous)){if(value===undefined)delete process.env[key];else process.env[key]=value;}}
});

test("account entry points share the server gate and secure cookie configuration",()=>{
 for(const file of ['../app/api/account/route.ts','../app/api/account/export/route.ts','../app/api/account/delete/route.ts','../app/api/account/delete/start/route.ts','../app/api/auth/recover/route.ts','../app/api/auth/config/route.ts','../app/auth/callback/route.ts','../proxy.ts']){
  const source=readFileSync(new URL(file,import.meta.url),'utf8');assert.match(source,/isAuthEnabled\(/,file);
 }
 for(const file of ['../app/dashboard/page.tsx','../app/dashboard/account/page.tsx','../app/account/page.tsx','../app/tools/questions-by-topics/page.tsx'])assert.match(readFileSync(new URL(file,import.meta.url),'utf8'),/authMayBeAvailable\(\)/,file);
 assert.match(readFileSync(new URL('../app/lib/sync/scope-boundary.tsx',import.meta.url),'utf8'),/body\.status==="disabled" && !accountActive/);
 assert.match(readFileSync(new URL('../app/lib/supabase/server.ts',import.meta.url),'utf8'),/secure:\s*process\.env\.NODE_ENV === "production"/);
 assert.match(readFileSync(new URL('../app/lib/supabase/browser.ts',import.meta.url),'utf8'),/window\.location\.protocol === "https:"/);
});

test("staging authentication requires its own opt-in, exact host and isolated project",()=>{
 const values={NODE_ENV:'production',VERCEL_ENV:'preview',THEMITEUS_STAGING_AUTH_ENABLED:'1',THEMITEUS_PRODUCTION_AUTH_ENABLED:'0',THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF:'aaaaaaaaaaaaaaaaaaaa',THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF:'bbbbbbbbbbbbbbbbbbbb',NEXT_PUBLIC_SUPABASE_URL:'https://bbbbbbbbbbbbbbbbbbbb.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'sb_publishable_mock',SUPABASE_SECRET_KEY:'sb_secret_mock',DELETION_AUTH_SECRET:'x'.repeat(43),RESEND_API_KEY:'mock',RESEND_FROM_EMAIL:'test@example.invalid',RESEND_TRACKING_DISABLED:'1'};
 const old=Object.fromEntries(Object.keys(values).map(k=>[k,process.env[k]]));
 try{Object.assign(process.env,values);assert.equal(isAuthEnabled('https://staging.themiteus.study'),true);assert.equal(authMayBeAvailable(),true);for(const host of ['https://themiteus.study','http://staging.themiteus.study','https://staging.themiteus.study.evil.example','https://preview.vercel.app'])assert.equal(isAuthEnabled(host),false);for(const [key,bad] of [['THEMITEUS_STAGING_AUTH_ENABLED','0'],['VERCEL_ENV','production'],['NEXT_PUBLIC_SUPABASE_URL','https://aaaaaaaaaaaaaaaaaaaa.supabase.co'],['THEMITEUS_NONPRODUCTION_SUPABASE_PROJECT_REF',values.THEMITEUS_PRODUCTION_SUPABASE_PROJECT_REF],['RESEND_TRACKING_DISABLED','0']]){process.env[key]=bad;assert.equal(isAuthEnabled('https://staging.themiteus.study'),false,key);process.env[key]=values[key];}}
 finally{for(const [key,value] of Object.entries(old)){if(value===undefined)delete process.env[key];else process.env[key]=value;}}
});
