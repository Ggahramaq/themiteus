"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "../../i18n/language";
import { createBrowserSupabase } from "../supabase/browser";
import { bindAccountAdapter, setDataScope, scopedKey } from "./scope";
import { accountAdapter, legacyMigrationKey } from "./workspace-adapter";
import { createAccountStorage, createSupabaseGateway, syncAccount, type AccountStorage, type CloudDocument, type CloudRow, type LocalAccountCopy } from "./cloud";
import { isInvalidSessionError } from "../supabase/session-recovery";
import { hadPriorSession, markSessionActive, noteExistingSessionCookie, recoverInvalidSession, redirectAfterRecovery } from "../supabase/recover-client";
import { authEventAction } from "../supabase/auth-events";
import { finishFocusTimer, stopStudyTimer } from "../../dashboard/timer-data";
import { appendStudySession } from "../../dashboard/workspace-data";
import { tabSlot, renewTabSlot } from "./tab-slot";
import { ConflictDialog, GuestImport, type ConflictReview } from "./sync-tools";
import { drainOrphanQueues } from "./orphan-queues";
import { clearDeletedAccount, deletionMarker } from "./account-deletion";

const copy = {
 en: {checking:"Checking your session and saved progress...", unavailable:"Your session or saved progress could not be verified. Your data remains on this device.", retry:"Try again", account:"Account settings", synced:"Saved to cloud", saving:"Saving to cloud...", pending:"Changes saved on this device; waiting to sync.", conflict:"Changes need review. Reopen this workspace to check for updates; local changes are preserved.", storageError:"A change could not be saved on this device. Check browser storage and try again.", busy:"This account is open in another tab. Close that tab, then try again."},
 ru: {checking:"Проверяем сеанс и сохранённый прогресс...", unavailable:"Не удалось проверить сеанс или прогресс. Данные сохранены на устройстве.", retry:"Повторить", account:"Настройки аккаунта", synced:"Сохранено в облаке", saving:"Сохранение в облаке...", pending:"Изменения сохранены на устройстве и ожидают синхронизации.", conflict:"Изменения требуют проверки. Откройте рабочее пространство заново; локальные данные сохранены.", storageError:"Не удалось сохранить изменение на устройстве. Проверьте хранилище браузера.", busy:"Этот аккаунт открыт в другой вкладке. Закройте её и повторите попытку."},
 az: {checking:"Sessiya və saxlanmış irəliləyiş yoxlanılır...", unavailable:"Sessiyanı və ya irəliləyişi yoxlamaq olmadı. Məlumatlar cihazda saxlanılıb.", retry:"Yenidən cəhd et", account:"Hesab ayarları", synced:"Buludda saxlanıldı", saving:"Buludda saxlanılır...", pending:"Dəyişikliklər cihazda saxlanılıb və sinxronizasiya gözləyir.", conflict:"Dəyişiklikləri yoxlamaq lazımdır. İş sahəsini yenidən açın; yerli məlumatlar saxlanılıb.", storageError:"Dəyişiklik cihazda saxlanılmadı. Brauzerin yaddaşını yoxlayın.", busy:"Bu hesab başqa vərəqdə açıqdır. Həmin vərəqi bağlayıb yenidən cəhd edin."},
};
type Status = "synced" | "saving" | "pending" | "conflict" | "storageError";
export default function DataScopeBoundary({children,localTestPossible}:{children:React.ReactNode;localTestPossible:boolean}) {
 const {language}=useLanguage(); const t=copy[language];
 const [state,setState]=useState<"checking"|"ready"|"error"|"busy">(localTestPossible?"checking":"ready");
 const [status,setStatus]=useState<Status|null>(null); const [retry,setRetry]=useState(0);
 const [integration,setIntegration]=useState<{owner:string;adapter:ReturnType<typeof accountAdapter>;changed:()=>void;retry:()=>void;resolve:(candidate:CloudDocument,original:LocalAccountCopy,remote:CloudRow,sourceSlot?:string)=>Promise<boolean>}|null>(null);
 const [review,setReview]=useState<ConflictReview|null>(null);const [reviewOpen,setReviewOpen]=useState(false);
 useEffect(()=>{
  if(!localTestPossible){setDataScope({kind:"guest"});return;}
  let active=true, generation=0, running=false, queued=false, mounted=false, storageFailed=false, lastCheck=0, accountActive=false, runEpoch=0, failures=0, conflicted=false;
  let verifiedOwner:string|null=null, authCheck:Promise<void>|null=null;
  let release:(()=>void)|undefined, timer:number|undefined, poll:number|undefined;
  noteExistingSessionCookie();const client=createBrowserSupabase(), gateway=createSupabaseGateway(client);
  const stop=()=>{if(timer)window.clearTimeout(timer);if(poll)window.clearInterval(poll);timer=undefined;poll=undefined;release?.();release=undefined;};
  let run:()=>void=()=>{};
  const stopTimersForAccountChange=()=>{try{stopStudyTimer(appendStudySession);finishFocusTimer(appendStudySession,false);}catch{if(!storageFailed)setStatus("storageError");}};
  const onLocalChange=()=>{failures=0;conflicted=false;if(!storageFailed)setStatus("pending");if(running){queued=true;return;}if(timer)window.clearTimeout(timer);timer=window.setTimeout(()=>run(),900);};
  let slot=tabSlot(),adapter=accountAdapter(window.localStorage,onLocalChange,slot);
  const verify=(recoveryRetries=0)=>{
   const serial=++generation;runEpoch++;running=false;queued=false;failures=0;conflicted=false;if(mounted)stopTimersForAccountChange();setDataScope({kind:"locked"}); stop(); setState("checking"); setStatus(null);setIntegration(null);setReview(null);setReviewOpen(false); mounted=false;
   void (async()=>{
    const response=await fetch("/api/account",{cache:"no-store"});const body=await response.json() as {status?:string;id?:string;name?:string;fingerprint?:string};
    if(!active||serial!==generation)return;
    if(response.status===503 && body.status==="disabled" && !accountActive){bindAccountAdapter(null);setDataScope({kind:"guest"});setState("ready");return;}
    if(response.status===401 && (body.status==="invalid_session" || (body.status==="signed_out" && (accountActive || hadPriorSession())))){
      if(typeof body.fingerprint!=="string")throw Error("Session recovery unavailable");
      markSessionActive();const outcome=await recoverInvalidSession(body.fingerprint);
      if(!active||serial!==generation)return;
      if(outcome==="cleared"){bindAccountAdapter(null);redirectAfterRecovery();return;}
      if(outcome==="changed" && recoveryRetries<1){verify(recoveryRetries+1);return;}
      throw Error("Session recovery unavailable");
    }
    if(response.status===401&&body.status==="signed_out"){bindAccountAdapter(null);setDataScope({kind:"guest"});setState("ready");return;}
    if(!response.ok||body.status!=="signed_in"||typeof body.id!=="string")throw Error("Session unavailable");
    const owner=body.id.toLowerCase();
    if(!navigator.locks)throw Error("Browser locking is unavailable");
    const acquire=(current:string)=>new Promise<boolean>((resolve)=>{void navigator.locks.request(`themiteus-sync:${owner}:${current}`,{ifAvailable:true},async lock=>{if(!lock){resolve(false);return;}if(!active||serial!==generation){resolve(false);return;}resolve(true);await new Promise<void>(done=>{release=done;});}).catch(()=>resolve(false));});
    let acquired=await acquire(slot);
    if(!acquired && active && serial===generation){const prior=adapter.copies.load(owner);slot=renewTabSlot();adapter=accountAdapter(window.localStorage,onLocalChange,slot);if(prior)adapter.copies.save(owner,prior);acquired=await acquire(slot);}
    if(!active||serial!==generation){release?.();release=undefined;return;}
    if(!acquired){setState("busy");return;}
    const connection=await adapter.initialize(owner,gateway);
    if(!active||serial!==generation)return;
    let initial:Status=connection === "online" ? "synced" : "pending";
    const current=adapter.copies.load(owner);
    if(connection === "online" && current && (current.dirty || current.baseRevision>=0)) { try { const result=await syncAccount(owner,adapter.copies,gateway);initial=result.status==="conflict"?"conflict":result.status==="synced"?"synced":"pending";if(result.status==="conflict"){conflicted=true;setReview({local:current,remote:result.remote,conflicts:result.conflicts});}else if(result.status==="synced")localStorage.setItem(legacyMigrationKey(owner),"1"); } catch { initial="pending"; } }
    if(!active||serial!==generation)return;
    bindAccountAdapter(adapter);setDataScope({kind:"account",owner,name:body.name});markSessionActive();accountActive=true;verifiedOwner=owner;setStatus(initial);setState("ready");mounted=true;
    const refreshViews=()=>{for(const key of ["themiteus-learning-workspace-v1","themiteus-learning-insights-v1"])window.dispatchEvent(new StorageEvent("storage",{key:scopedKey(key)}));window.dispatchEvent(new Event("themiteus-cloud-update"));window.dispatchEvent(new Event("themiteus-data-scope"));};
    setIntegration({owner,adapter,changed:()=>{refreshViews();onLocalChange();},retry:()=>{failures=0;conflicted=false;run();},resolve:async(candidate,original,remote,sourceSlot)=>{if(!active||serial!==generation||running)return false;const save=(store:AccountStorage)=>{if(!active||serial!==generation||JSON.stringify(store.load(owner))!==JSON.stringify(original))return false;store.save(owner,{...original,baseRevision:remote.revision,base:remote.data,data:candidate,dirty:true});return true;};const saved=sourceSlot && sourceSlot!==slot?await navigator.locks.request(`themiteus-sync:${owner}:${sourceSlot}`,{ifAvailable:true},lock=>lock?save(createAccountStorage(localStorage,sourceSlot)):false):save(adapter.copies);if(!saved)return false;setReview(null);refreshViews();onLocalChange();return true;}});
    const guarded:AccountStorage={load:adapter.copies.load,save(id,next){const existing=adapter.copies.load(id);adapter.copies.save(id,next);if(mounted && existing && JSON.stringify(existing.data)!==JSON.stringify(next.data)){for(const key of ["themiteus-learning-workspace-v1","themiteus-learning-insights-v1"])window.dispatchEvent(new StorageEvent("storage",{key:scopedKey(key)}));window.dispatchEvent(new Event("themiteus-cloud-update"));window.dispatchEvent(new Event("themiteus-data-scope"));}}};
    const scheduleRetry=()=>{failures++;if(failures<5){if(timer)window.clearTimeout(timer);timer=window.setTimeout(run,Math.min(30000,1000*2**(failures-1)));}};
    run=()=>{if(!active||serial!==generation||running||conflicted||failures>=5)return;running=true;const thisRun=++runEpoch;lastCheck=Date.now();if(!storageFailed)setStatus("saving");void syncAccount(owner,guarded,gateway).then(async result=>{
      if(!active||serial!==generation||storageFailed)return;const cached=adapter.copies.load(owner);
      if(result.status==="conflict" && cached){conflicted=true;setReview({local:cached,remote:result.remote,conflicts:result.conflicts});setStatus("conflict");return;}
      const emptyCloud=result.status==="retry" && cached && !cached.dirty && cached.baseRevision===-1;
      if(result.status==="retry"&&!emptyCloud){scheduleRetry();setStatus("pending");return;}
      if(result.status==="synced")localStorage.setItem(legacyMigrationKey(owner),"1");
      const orphan=await drainOrphanQueues(owner,slot,localStorage,gateway,navigator.locks);
      if(!active||serial!==generation)return;
      if(orphan.conflict){conflicted=true;setReview({local:orphan.conflict.local,remote:orphan.conflict.remote,conflicts:orphan.conflict.conflicts,sourceSlot:orphan.conflict.slot});setStatus("conflict");return;}
      if(orphan.pending){scheduleRetry();setStatus("pending");return;}
      failures=0;setReview(null);if(orphan.updated){queued=true;setStatus("pending");return;}setStatus("synced");
    }).catch(error=>{if(!active||serial!==generation)return;if(isInvalidSessionError(error,true) || (error instanceof Error && error.message==="Account changed or session unavailable")){void fetch("/api/account",{cache:"no-store"}).then(async response=>{const body=await response.json() as {status?:string;id?:string};if(!active||serial!==generation)return;if(response.status===401 && body.status==="signed_out")checkAuth();else if((response.status===401 && body.status==="invalid_session") || (response.status===403 && body.status==="identity_not_allowed") || (response.ok && body.status==="signed_in" && body.id?.toLowerCase()!==owner))verify();else if(!storageFailed){setStatus("pending");scheduleRetry();}}).catch(()=>{if(active&&serial===generation&&!storageFailed){setStatus("pending");scheduleRetry();}});return;}if(!storageFailed){setStatus("pending");scheduleRetry();}}).finally(()=>{if(thisRun!==runEpoch)return;running=false;if(queued&&active&&serial===generation){queued=false;run();}});};
    if(initial!=="conflict")timer=window.setTimeout(run,initial==="pending"?1500:500);
    poll=window.setInterval(run,30000);
   })().catch(()=>{if(active&&serial===generation){stop();setDataScope({kind:"locked"});setState("error");}});
  };
  const checkAuth=()=>{if(authCheck)return;const serial=generation;const check=async()=>{let response=await fetch("/api/account",{cache:"no-store"});let body=await response.json() as {status?:string;id?:string};if(response.status===401 && body.status==="signed_out"){await new Promise(resolve=>window.setTimeout(resolve,500));if(!active||serial!==generation)return;response=await fetch("/api/account",{cache:"no-store"});body=await response.json() as {status?:string;id?:string};}if(!active||serial!==generation)return;if((response.status===401 && (body.status==="invalid_session" || body.status==="signed_out"))||(response.status===403 && body.status==="identity_not_allowed")||(response.ok && body.status==="signed_in" && body.id?.toLowerCase()!==verifiedOwner))verify();};authCheck=check().catch(()=>{if(active&&serial===generation&&!storageFailed)setStatus("pending");}).finally(()=>{authCheck=null;});};
  const {data:{subscription}}=client.auth.onAuthStateChange((event,session)=>{const action=authEventAction(event,verifiedOwner,session?.user?.id??null);if(action==="switch"){if(mounted){stopTimersForAccountChange();setDataScope({kind:"locked"});setState("checking");mounted=false;}if(timer)window.clearTimeout(timer);timer=window.setTimeout(()=>verify(),0);}else if(action==="background" && event==="SIGNED_OUT")window.setTimeout(checkAuth,0);else if(action==="background" && Date.now()-lastCheck>15000)window.setTimeout(run,0);});
  const onVisible=()=>{if(document.visibilityState==="visible" && Date.now()-lastCheck>15000)run();}; const onOnline=()=>{failures=0;run();}; const onStorageError=()=>{storageFailed=true;setStatus("storageError");};
  const onStorage=(event:StorageEvent)=>{
   if(verifiedOwner && event.key===deletionMarker(verifiedOwner) && event.newValue){
    const deleted=verifiedOwner;generation++;runEpoch++;running=false;queued=false;mounted=false;stop();
    try{clearDeletedAccount(localStorage,deleted,sessionStorage);}catch{/* Keep the tombstone; late writes remain blocked. */}
    setDataScope({kind:"locked"});bindAccountAdapter(null);setIntegration(null);setState("checking");
    void fetch("/api/account",{cache:"no-store"}).then(async response=>{const body=await response.json() as {status?:string;id?:string;fingerprint?:string};if(!active)return;if(response.ok&&body.status==="signed_in"&&body.id?.toLowerCase()!==deleted){verify();return;}if(response.status===401&&body.status==="invalid_session"&&body.fingerprint){const result=await recoverInvalidSession(body.fingerprint);if(result==="changed"){verify();return;}if(result!=="cleared")throw Error("Cleanup unavailable");}else if(response.status!==401||body.status!=="signed_out")throw Error("Session unavailable");window.location.replace("/");}).catch(()=>{if(active)setState("error");});
    return;
   }
   if(verifiedOwner && event.key?.startsWith(`themiteus-account-v1:${verifiedOwner}:`) && !event.key.endsWith(`:${slot}`)){failures=0;conflicted=false;if(timer)window.clearTimeout(timer);timer=window.setTimeout(run,900);}
  };
  document.addEventListener("visibilitychange",onVisible);window.addEventListener("online",onOnline);window.addEventListener("storage",onStorage);window.addEventListener("themiteus-storage-failed",onStorageError);verify();
  return()=>{active=false;generation++;setDataScope({kind:"locked"});stop();bindAccountAdapter(null);setDataScope({kind:"guest"});subscription.unsubscribe();document.removeEventListener("visibilitychange",onVisible);window.removeEventListener("online",onOnline);window.removeEventListener("storage",onStorage);window.removeEventListener("themiteus-storage-failed",onStorageError);};
 },[localTestPossible,retry]);
 if(state!=="ready")return <div className="sync-shell"><aside aria-label="Themiteus Prep">Themiteus prep</aside><main><div className="sync-shell-bar"/><div className="sync-shell-content" aria-busy={state==="checking"}>{state!=="checking"&&<p role="status">{state==="busy"?t.busy:t.unavailable} <button onClick={()=>setRetry(x=>x+1)}>{t.retry}</button> <Link href="/dashboard/account">{t.account}</Link></p>}</div></main></div>;
 return <>{status && <div role="status" className="sync-status">{t[status]} {status==="pending"&&integration&&<button onClick={integration.retry}>{t.retry}</button>}{status==="conflict"&&<button onClick={()=>setReviewOpen(true)}>{language==="ru"?"Проверить":language==="az"?"Yoxla":"Review"}</button>}</div>}{integration&&<GuestImport key={integration.owner} owner={integration.owner} adapter={integration.adapter} onChanged={integration.changed}/>}{reviewOpen&&review&&integration&&<ConflictDialog review={review} onClose={()=>setReviewOpen(false)} onApply={integration.resolve}/>}{children}</>;
}
