"use client";
import { authStorageKey, isSessionCookie, priorSessionKey } from "./session-recovery";

export function markSessionActive():void {try{sessionStorage.setItem(priorSessionKey,"1");}catch{/* Session tracking is optional. */}}
export function clearSessionMarker():void {try{sessionStorage.removeItem(priorSessionKey);}catch{/* Storage can be disabled. */}}
export function hadPriorSession():boolean {try{return sessionStorage.getItem(priorSessionKey)==="1";}catch{return false;}}
/** Capture the presence of an existing session before the SDK can remove stale cookies. */
export function noteExistingSessionCookie():void {
  try{const url=process.env.NEXT_PUBLIC_SUPABASE_URL;if(!url)return;const base=authStorageKey(url);const names=document.cookie.split(";").map(part=>part.trim().split("=",1)[0]);if(names.some(name=>isSessionCookie(name,base)))markSessionActive();}catch{/* A missing marker never authorizes access. */}
}
export async function recoverInvalidSession(fingerprint:string):Promise<"cleared"|"changed"|"failed"> {
  try {
    const response=await fetch("/api/auth/recover",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({fingerprint}),cache:"no-store"});
    if(response.status===409)return "changed";
    if(!response.ok)return "failed";
    const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
    if(url){const base=authStorageKey(url);for(const kind of ["localStorage","sessionStorage"] as const){try{const storage=window[kind];const keys=Array.from({length:storage.length},(_,i)=>storage.key(i)).filter((key):key is string=>!!key&&isSessionCookie(key,base));for(const key of keys)storage.removeItem(key);}catch{/* Cookie cleanup still completed on the server. */}}}
    clearSessionMarker();
    return "cleared";
  }catch{return "failed";}
}
export function redirectAfterRecovery():void {window.location.replace("/auth?session=expired");}
