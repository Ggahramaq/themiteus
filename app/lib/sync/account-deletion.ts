const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function deletionMarker(owner:string) {if(!uuid.test(owner))throw new Error("Invalid account");return `themiteus-deleted-account:${owner.toLowerCase()}`;}
export function isDeletedAccount(storage:Pick<Storage,"getItem">,owner:string) {return storage.getItem(deletionMarker(owner))!==null;}

/** Set the tombstone before removing data so late tab writes cannot recreate it. */
export function clearDeletedAccount(storage:Storage,owner:string,session?:Pick<Storage,"removeItem">) {
 const id=owner.toLowerCase();storage.setItem(deletionMarker(id),"1");
 const keys=Array.from({length:storage.length},(_,i)=>storage.key(i)).filter((key):key is string=>!!key);
 for(const key of keys)if(key===`themiteus-account-v1:${id}` || key.startsWith(`themiteus-account-v1:${id}:`) || key===`themiteus-account-v1-migrated:${id}` || key.startsWith(`themiteus-user:${id}:`))storage.removeItem(key);
 session?.removeItem(`themiteus-import-skip:${id}`);
}
