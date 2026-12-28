import test from "node:test";
import assert from "node:assert/strict";
import {authEventAction} from "../app/lib/supabase/auth-events.ts";
import {setDataScope} from "../app/lib/sync/scope.ts";
import {startStudyTimer,loadStudyTimer,stopStudyTimer,toggleStudyTimer,emptyFocusTimer,loadFocusTimer,startFocusTimer,finishFocusTimer,settleFocusTimer,elapsedSeconds} from "../app/dashboard/timer-data.ts";

function storage(){const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)};}
const A="11111111-1111-4111-8111-111111111111",B="22222222-2222-4222-8222-222222222222";
test("routine same-account events never request a workspace switch",()=>{
 for(let i=0;i<100;i++)assert.equal(authEventAction("SIGNED_IN",A,A),"background");
 assert.equal(authEventAction("TOKEN_REFRESHED",A,A),"ignore");assert.equal(authEventAction("SIGNED_OUT",A,null),"background");assert.equal(authEventAction("SIGNED_IN",A,null),"background");assert.equal(authEventAction("SIGNED_IN",A,B),"switch");assert.equal(authEventAction("SIGNED_IN",null,A),"switch");
});
test("study timer survives reload and records one stable session",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"account",owner:A});const timer=startStudyTimer("topic",1000);const reloaded=loadStudyTimer();assert.equal(reloaded.id,timer.id);assert.equal(elapsedSeconds(reloaded.accumulatedSeconds,reloaded.startedAt,reloaded.running,62000),61);const sessions=[];stopStudyTimer(s=>sessions.push(s),62000);stopStudyTimer(s=>sessions.push(s),65000);assert.equal(sessions.length,1);assert.equal(sessions[0].id,timer.id);assert.equal(sessions[0].durationSeconds,61);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("focus timer persists paused and running segments and caps automatic completion",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});const sessions=[];startFocusTimer(emptyFocusTimer(),"topic",1000);const paused=finishFocusTimer(s=>sessions.push(s),false,61000);assert.equal(paused.accumulatedSeconds,60);assert.equal(paused.running,false);const resumed=startFocusTimer(loadFocusTimer(),"topic",71000);assert.notEqual(resumed.segmentId,sessions[0].id);const finished=settleFocusTimer(s=>sessions.push(s),71000+1500*1000);assert.equal(finished.phase,"break");assert.equal(finished.running,false);assert.equal(sessions.reduce((sum,s)=>sum+s.durationSeconds,0),1500);settleFocusTimer(s=>sessions.push(s),9999999);assert.equal(sessions.length,2);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("account timers stay separate from guests and other accounts",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});startStudyTimer("guest",1000);setDataScope({kind:"account",owner:A});assert.equal(loadStudyTimer(),null);startStudyTimer("account-a",2000);setDataScope({kind:"account",owner:B});assert.equal(loadStudyTimer(),null);setDataScope({kind:"account",owner:A});assert.equal(loadStudyTimer().resourceId,"account-a");setDataScope({kind:"guest"});assert.equal(loadStudyTimer().resourceId,"guest");}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("a failed session save keeps the timer available for retry",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});const original=startStudyTimer("topic",1000);assert.throws(()=>stopStudyTimer(()=>{throw Error("storage unavailable")},61000));assert.equal(loadStudyTimer().id,original.id);const sessions=[];stopStudyTimer(s=>sessions.push(s),61000);assert.equal(sessions.length,1);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("focus time is not lost or double-counted when saving must be retried",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});const timer=startFocusTimer(emptyFocusTimer(),"topic",1000);const saved=new Map();assert.throws(()=>finishFocusTimer(session=>{saved.set(session.id,session);throw Error("interrupted")},false,31000));assert.equal(loadFocusTimer().running,true);finishFocusTimer(session=>saved.set(session.id,session),false,31000);assert.equal(saved.size,1);assert.equal(saved.get(timer.segmentId).durationSeconds,30);assert.equal(loadFocusTimer().accumulatedSeconds,30);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("study timer preserves paused time without counting the pause",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});startStudyTimer("topic",1000);const paused=toggleStudyTimer(31000);assert.equal(paused.running,false);assert.equal(paused.accumulatedSeconds,30);const resumed=toggleStudyTimer(61000);assert.equal(resumed.running,true);const sessions=[];stopStudyTimer(s=>sessions.push(s),91000);assert.equal(sessions[0].durationSeconds,60);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("a verified account timer can be finalized after navigation without touching guest data",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});startStudyTimer("guest",1000);setDataScope({kind:"account",owner:A});const accountTimer=startStudyTimer("account",2000);setDataScope({kind:"guest"});const owned={getItem:k=>local.getItem(`themiteus-user:${A}:${k}`),setItem:(k,v)=>local.setItem(`themiteus-user:${A}:${k}`,v),removeItem:k=>local.removeItem(`themiteus-user:${A}:${k}`)};const sessions=[];stopStudyTimer(s=>sessions.push(s),32000,owned);assert.equal(sessions[0].id,accountTimer.id);assert.equal(sessions[0].durationSeconds,30);assert.equal(loadStudyTimer().resourceId,"guest");}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("retry after a failed timer removal retains the same session identifier",()=>{
 const local=storage();let fail=true;const broken={...local,removeItem:key=>{if(fail){fail=false;throw Error("interrupted");}local.removeItem(key);}};globalThis.window={localStorage:broken,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});const timer=startStudyTimer("topic",1000);const saved=new Map();assert.throws(()=>stopStudyTimer(session=>saved.set(session.id,session),31000));stopStudyTimer(session=>saved.set(session.id,session),31000);assert.equal(saved.size,1);assert.equal(saved.get(timer.id).durationSeconds,30);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
test("running focus and study timers cannot count the same interval",()=>{
 const local=storage();globalThis.window={localStorage:local,dispatchEvent:()=>true};try{setDataScope({kind:"guest"});startStudyTimer("topic",1000);assert.throws(()=>startFocusTimer(emptyFocusTimer(),"topic",2000),{name:"TimerConflictError"});toggleStudyTimer(3000);startFocusTimer(emptyFocusTimer(),"topic",4000);assert.throws(()=>toggleStudyTimer(5000),{name:"TimerConflictError"});finishFocusTimer(()=>{},false,6000);assert.equal(toggleStudyTimer(7000).running,true);}finally{setDataScope({kind:"guest"});delete globalThis.window;}
});
