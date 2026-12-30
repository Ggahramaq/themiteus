import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { allowedOrigin, parseSubmission } from "../app/lib/feedback-submission.ts";
const valid = { category:"idea", pageTopic:"Biology", message:"A useful suggestion", website:"" };
test("accepts only supported bounded submissions and rejects bots",()=>{
  assert.deepEqual(parseSubmission(valid),{category:"idea",pageTopic:"Biology",message:"A useful suggestion",rating:null});
  for(const bad of [null,[],{...valid,category:"review"},{...valid,website:"bot"},{...valid,message:"short"},{...valid,message:"a".repeat(801)},{...valid,pageTopic:"a".repeat(201)},{...valid,message:"valid text\u0000bad"},{...valid,email:"private@example.com"}]) assert.equal(parseSubmission(bad),null);
  assert.equal(parseSubmission({...valid,message:"a".repeat(800)})?.message.length,800);
});
test("reviews require a topic and one to five stars, and allow longer text",()=>{
 const review={...valid,category:"review",rating:5,message:"a".repeat(2000)};
 assert.equal(parseSubmission(review)?.rating,5);
 for(const bad of [{...review,pageTopic:"  "},{...review,rating:null},{...review,rating:0},{...review,rating:6},{...review,rating:2.5},{...review,message:"a".repeat(2001)},{...valid,rating:5}]) assert.equal(parseSubmission(bad),null);
});
test("requires an exact origin and explicit local testing",()=>{
  assert.equal(allowedOrigin("https://themiteus.study","themiteus.study",{NODE_ENV:"production",VERCEL:"1"}),true);
  for(const origin of [null,"https://themiteus.study.evil.example","http://themiteus.study","https://staging.themiteus.study"]) assert.equal(allowedOrigin(origin,"themiteus.study",{NODE_ENV:"production",VERCEL:"1"}),false);
  assert.equal(allowedOrigin("http://localhost:3000","localhost:3000",{NODE_ENV:"development",FEEDBACK_LOCAL_TEST:"1"}),true);
  assert.equal(allowedOrigin("http://localhost:3000","localhost:3000",{NODE_ENV:"development"}),false);
});
test("migration denies public table access and limits execution",()=>{
 const sql=readFileSync(new URL("../supabase/migrations/202612300001_private_feedback.sql",import.meta.url),"utf8");
 assert.match(sql,/enable row level security/g);assert.match(sql,/revoke all on themiteus_feedback_private\.feedback_submissions from public, anon, authenticated, service_role/i);
 assert.match(sql,/grant execute on function public\.submit_private_feedback\(text,text,text,text\) to service_role/i);
 assert.match(sql,/pg_advisory_xact_lock/);assert.match(sql,/if per_ip > 3/);assert.match(sql,/if overall > 200/);
});
import { handleFeedback } from "../app/lib/feedback-handler.ts";
const env={NODE_ENV:"production",VERCEL:"1",FEEDBACK_ENABLED:"1",FEEDBACK_ABUSE_CONTROLS_READY:"1",NEXT_PUBLIC_SUPABASE_URL:"https://abcdefghijklmnopqrst.supabase.co",SUPABASE_SECRET_KEY:"sb_secret_test",FEEDBACK_RATE_SECRET:"x".repeat(43)};
const request=(body=valid,headers={})=>new Request("https://themiteus.study/api/feedback",{method:"POST",headers:{origin:"https://themiteus.study",host:"themiteus.study","content-type":"application/json","x-vercel-forwarded-for":"192.0.2.5",...headers},body:JSON.stringify(body)});
test("only a confirmed database save returns success",async()=>{
 let called=0;const save=async(bucket,data)=>{called++;assert.match(bucket,/^[a-f0-9]{64}$/);assert.equal(data.message,valid.message);return "saved"};
 assert.deepEqual(await handleFeedback(request(),env,save),{status:"saved",code:200});assert.equal(called,1);
 assert.deepEqual(await handleFeedback(request(),env,async()=>{throw Error("offline")}),{status:"unavailable",code:503});
 assert.deepEqual(await handleFeedback(request(),env,async()=>"limited"),{status:"limited",code:429});
 assert.deepEqual(await handleFeedback(request(),env,async()=>null),{status:"unavailable",code:503});
 assert.deepEqual(await handleFeedback(request({...valid,website:"spam"}),env,save),{status:"invalid",code:400});assert.equal(called,1);
 assert.deepEqual(await handleFeedback(request(valid,{origin:"https://evil.invalid"}),env,save),{status:"forbidden",code:403});
 assert.deepEqual(await handleFeedback(request(valid,{"x-vercel-forwarded-for":"spoofed"}),env,save),{status:"unavailable",code:503});
 assert.deepEqual(await handleFeedback(request(),{...env,FEEDBACK_ABUSE_CONTROLS_READY:"0"},save),{status:"unavailable",code:503});
});
