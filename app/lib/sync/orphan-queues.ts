import { createAccountStorage, syncAccount, type CloudGateway, type CloudRow, type LocalAccountCopy } from "./cloud";
import type { MergeConflict } from "./merge";

type Locking = Pick<LockManager,"request">;
export type OrphanConflict={slot:string;local:LocalAccountCopy;remote:CloudRow;conflicts:MergeConflict[]};
/** Recover unsent queues from closed tabs. A live tab keeps its own lock. */
export async function drainOrphanQueues(owner:string,activeSlot:string,storage:Storage,cloud:CloudGateway,locks:Locking,limit=8):Promise<{updated:boolean;pending:boolean;conflict?:OrphanConflict}> {
  const prefix=`themiteus-account-v1:${owner.toLowerCase()}:`,uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const slots:string[]=[];for(let i=0;i<storage.length;i++){const key=storage.key(i);if(key?.startsWith(prefix)){const slot=key.slice(prefix.length);if(uuid.test(slot)&&slot!==activeSlot)slots.push(slot);}}
  let updated=false,pending=false,processed=0;
  for(const slot of slots){if(processed>=limit){pending=true;break;}const store=createAccountStorage(storage,slot);let copy:LocalAccountCopy|null;try{copy=store.load(owner);}catch{pending=true;continue;}if(!copy?.dirty)continue;processed++;
    const result=await locks.request(`themiteus-sync:${owner}:${slot}`,{ifAvailable:true},async lock=>{if(!lock)return null;const current=store.load(owner);if(!current?.dirty)return null;try{return {current,result:await syncAccount(owner,store,cloud)};}catch{return {current,result:{status:"retry" as const}};}});
    if(!result)continue;if(result.result.status==="conflict")return {updated,pending,conflict:{slot,local:result.current,remote:result.result.remote,conflicts:result.result.conflicts}};
    if(result.result.status==="synced")updated=true;else pending=true;
  }
  return {updated,pending};
}
