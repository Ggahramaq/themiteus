import { scopedStorage } from "../lib/sync/scope.ts";
import type { StudySession } from "./workspace-data";
type TimerStorage=Pick<Storage,"getItem"|"setItem"|"removeItem">;

export type StudyTimer = { version:1; id:string; resourceId:string; startedAt:number; segmentStartedAt?:number|null; accumulatedSeconds:number; running:boolean };
export type FocusTimerState = { version:1; phase:"focus"|"break"; running:boolean; accumulatedSeconds:number; segmentStartedAt:number|null; segmentId:string; resourceId:string };
export const studyTimerKey="themiteus-study-timer-v1", focusTimerKey="themiteus-focus-timer-v1";
const id=()=>globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
export class TimerConflictError extends Error {constructor(){super("Pause or stop the other timer first.");this.name="TimerConflictError";}}
export const emptyFocusTimer=():FocusTimerState=>({version:1,phase:"focus",running:false,accumulatedSeconds:0,segmentStartedAt:null,segmentId:"",resourceId:""});
export function elapsedSeconds(accumulated:number,startedAt:number|null,running:boolean,now=Date.now()):number {
 return Math.max(0,accumulated)+(running && startedAt!==null ? Math.max(0,Math.floor((now-startedAt)/1000)) : 0);
}
export function loadStudyTimer(storage:TimerStorage=scopedStorage):StudyTimer|null {try{const raw=storage.getItem(studyTimerKey);if(!raw)return null;const t=JSON.parse(raw) as StudyTimer;return t.version===1 && typeof t.id==="string" && !!t.id && typeof t.resourceId==="string" && !!t.resourceId && Number.isFinite(t.startedAt) && t.startedAt>=0 && (t.segmentStartedAt===undefined || t.segmentStartedAt===null || (Number.isFinite(t.segmentStartedAt) && t.segmentStartedAt>=0)) && Number.isFinite(t.accumulatedSeconds) && t.accumulatedSeconds>=0 && typeof t.running==="boolean" ? t:null;}catch{return null;}}
export function startStudyTimer(resourceId:string,now=Date.now()):StudyTimer {if(loadStudyTimer() || loadFocusTimer().running)throw new TimerConflictError();const timer:StudyTimer={version:1,id:id(),resourceId,startedAt:now,segmentStartedAt:now,accumulatedSeconds:0,running:true};scopedStorage.setItem(studyTimerKey,JSON.stringify(timer));return timer;}
export function toggleStudyTimer(now=Date.now()):StudyTimer|null {const timer=loadStudyTimer();if(!timer)return null;if(!timer.running && loadFocusTimer().running)throw new TimerConflictError();const next:StudyTimer=timer.running?{...timer,accumulatedSeconds:elapsedSeconds(timer.accumulatedSeconds,timer.segmentStartedAt??timer.startedAt,true,now),segmentStartedAt:null,running:false}:{...timer,segmentStartedAt:now,running:true};scopedStorage.setItem(studyTimerKey,JSON.stringify(next));return next;}
export function stopStudyTimer(record:(session:StudySession)=>void,now=Date.now(),storage:TimerStorage=scopedStorage):void {const timer=loadStudyTimer(storage);if(!timer)return;const seconds=elapsedSeconds(timer.accumulatedSeconds,timer.segmentStartedAt??timer.startedAt,timer.running,now);if(seconds>0)record({id:timer.id,resourceId:timer.resourceId,startedAt:new Date(timer.startedAt).toISOString(),durationSeconds:seconds});storage.removeItem(studyTimerKey);}
export function loadFocusTimer(storage:TimerStorage=scopedStorage):FocusTimerState {try{const raw=storage.getItem(focusTimerKey);if(!raw)return emptyFocusTimer();const t=JSON.parse(raw) as FocusTimerState;if(t.version===1 && (t.phase==="focus"||t.phase==="break") && typeof t.running==="boolean" && Number.isFinite(t.accumulatedSeconds) && t.accumulatedSeconds>=0 && (t.segmentStartedAt===null || (Number.isFinite(t.segmentStartedAt) && t.segmentStartedAt>=0)) && typeof t.segmentId==="string" && typeof t.resourceId==="string" && (!t.running || (t.segmentStartedAt!==null && !!t.segmentId)))return t;}catch{/* Invalid data is not used as a running timer. */}return emptyFocusTimer();}
export function saveFocusTimer(timer:FocusTimerState,storage:TimerStorage=scopedStorage):void {storage.setItem(focusTimerKey,JSON.stringify(timer));}
export function startFocusTimer(timer:FocusTimerState,resourceId:string,now=Date.now()):FocusTimerState {if(loadStudyTimer()?.running)throw new TimerConflictError();const next={...timer,running:true,segmentStartedAt:now,segmentId:id(),resourceId};saveFocusTimer(next);return next;}
export function finishFocusTimer(record:(session:StudySession)=>void,automatic:boolean,now=Date.now(),storage:TimerStorage=scopedStorage):FocusTimerState {
 const timer=loadFocusTimer(storage);if(!timer.running || timer.segmentStartedAt===null)return timer;
 const limit=(timer.phase==="focus"?25:5)*60;
 const segment=Math.max(0,Math.min(limit-timer.accumulatedSeconds,Math.floor((now-timer.segmentStartedAt)/1000)));
 if(timer.phase==="focus" && segment>0)record({id:timer.segmentId,resourceId:timer.resourceId,startedAt:new Date(timer.segmentStartedAt).toISOString(),durationSeconds:segment});
 const next:FocusTimerState={...timer,phase:automatic?(timer.phase==="focus"?"break":"focus"):timer.phase,running:false,accumulatedSeconds:automatic?0:timer.accumulatedSeconds+segment,segmentStartedAt:null};saveFocusTimer(next,storage);return next;
}
export function settleFocusTimer(record:(session:StudySession)=>void,now=Date.now()):FocusTimerState {const timer=loadFocusTimer();const limit=(timer.phase==="focus"?25:5)*60;return timer.running && elapsedSeconds(timer.accumulatedSeconds,timer.segmentStartedAt,true,now)>=limit?finishFocusTimer(record,true,now):timer;}
