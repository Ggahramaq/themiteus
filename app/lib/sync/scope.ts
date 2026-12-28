/** Per-tab storage scope. Authentication code must set an account only after
 * the server verifies the session. Guest data is never imported implicitly. */
export type DataScope = {kind:"locked"} | {kind:"guest"} | {kind:"account"; owner:string; name?:string};
let scope:DataScope={kind:"guest"};
type AccountAdapter={get(owner:string,key:string):string|null;set(owner:string,key:string,value:string|null):void};
let adapter:AccountAdapter|null=null;
export function bindAccountAdapter(next:AccountAdapter|null):void {adapter=next;}
const idPattern=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export function scopeIdentity():string{return scope.kind === "account" ? `account:${scope.owner}` : scope.kind;}
export function accountDisplayName():string {return scope.kind === "account" ? scope.name ?? "" : "";}
export function setDataScope(next:DataScope):void {if(next.kind === "account"&&!idPattern.test(next.owner))throw new Error("Invalid account");if(next.kind === "locked" && scope.kind !== "locked" && typeof window !== "undefined")window.dispatchEvent(new Event("themiteus-before-scope-lock"));scope=next.kind === "account"?{kind:"account",owner:next.owner.toLowerCase(),name:typeof next.name === "string" ? next.name.slice(0,100) : ""}:next;if(typeof window!=="undefined")window.dispatchEvent(new Event("themiteus-data-scope"));}
export function scopedKey(key:string):string {if(scope.kind==="locked")throw new Error("Data scope is locked");if(scope.kind==="account" && typeof window!=="undefined" && window.localStorage.getItem(`themiteus-deleted-account:${scope.owner}`)!==null)throw new Error("Account deleted");return scope.kind==="guest"?key:`themiteus-user:${scope.owner}:${key}`;}
export const scopedStorage={getItem(key:string){if(scope.kind==="account"&&adapter)return adapter.get(scope.owner,key);return window.localStorage.getItem(scopedKey(key));},setItem(key:string,value:string){try{if(scope.kind==="account"&&adapter){adapter.set(scope.owner,key,value);return;}window.localStorage.setItem(scopedKey(key),value);}catch(error){if(typeof window!=="undefined")window.dispatchEvent(new Event("themiteus-storage-failed"));throw error;}},removeItem(key:string){try{if(scope.kind==="account"&&adapter){adapter.set(scope.owner,key,null);return;}window.localStorage.removeItem(scopedKey(key));}catch(error){if(typeof window!=="undefined")window.dispatchEvent(new Event("themiteus-storage-failed"));throw error;}}};
export function matchesScopedKey(actual:string|null,key:string):boolean {if(actual===null)return true;try{return actual===scopedKey(key);}catch{return false;}}
