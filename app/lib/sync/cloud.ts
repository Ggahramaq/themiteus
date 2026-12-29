import type { SupabaseClient } from "@supabase/supabase-js";
import { mergeThreeWay, type Json, type MergeConflict } from "./merge";
import { hasOAuthSessionClaims, hasVerifiedGoogleIdentity } from "../supabase/identity-policy";
import { isDeletedAccount } from "./account-deletion";

export type CloudDocument = { schemaVersion: 1; workspace: { [key: string]: Json }; insights: { [key: string]: Json }; preferences: { [key: string]: Json }; tester: { [key: string]: Json } };
export type CloudRow = { revision: number; data: CloudDocument };
export type LocalAccountCopy = { version: 1; owner: string; baseRevision: number; base: CloudDocument | null; data: CloudDocument; dirty: boolean };
export type SyncResult = { status: "synced" } | { status: "no_local_data" } | { status: "conflict"; conflicts: MergeConflict[]; remote: CloudRow } | { status: "retry" };
export interface AccountStorage { load(owner: string): LocalAccountCopy | null; save(owner: string, copy: LocalAccountCopy): void; }
export interface CloudGateway { read(owner: string): Promise<CloudRow | null>; compareAndSet(owner: string, expectedRevision: number, data: CloudDocument): Promise<{ written: boolean; revision: number | null }>; }
const idPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
function validateOwner(owner: string) { if (!idPattern.test(owner)) throw new Error("Invalid account identifier"); }
const plainObject = (value: unknown): value is Record<string, Json> => !!value && typeof value === "object" && !Array.isArray(value) && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
function jsonValue(value: unknown, depth = 0): boolean {
  if (depth > 30) return false;
  if (value === null || typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (Array.isArray(value)) return value.every((item) => jsonValue(item, depth + 1));
  if (plainObject(value)) return Object.values(value).every((item) => jsonValue(item, depth + 1));
  return false;
}
export function validDocument(value: unknown): value is CloudDocument {
  if (!plainObject(value) || value.schemaVersion !== 1 || !plainObject(value.workspace) || !plainObject(value.insights) || !plainObject(value.preferences) || !plainObject(value.tester) || !jsonValue(value)) return false;
  try { const serialized = JSON.stringify(value); return !!serialized && new TextEncoder().encode(serialized).length <= 1024 * 1024; } catch { return false; }
}
export function createAccountStorage(storage: Storage,slot?:string): AccountStorage {
  if(slot && !idPattern.test(slot))throw new Error("Invalid tab identifier");
  const key = (owner: string) => { validateOwner(owner); return `themiteus-account-v1:${owner.toLowerCase()}${slot?`:${slot.toLowerCase()}`:""}`; };
  return {
    load(owner) { const raw = storage.getItem(key(owner)); if (!raw) return null; const copy = JSON.parse(raw) as LocalAccountCopy; if (copy.version !== 1 || typeof copy.owner !== "string" || copy.owner.toLowerCase() !== owner.toLowerCase() || !Number.isSafeInteger(copy.baseRevision) || copy.baseRevision < -1 || (copy.baseRevision === -1) !== (copy.base === null) || !validDocument(copy.data) || (copy.base !== null && !validDocument(copy.base)) || typeof copy.dirty !== "boolean") throw new Error("Invalid account cache"); return copy; },
    save(owner, copy) { validateOwner(owner); if(isDeletedAccount(storage,owner))throw new Error("Account deleted"); if (copy.owner.toLowerCase() !== owner.toLowerCase() || !validDocument(copy.data) || (copy.base !== null && !validDocument(copy.base)) || !Number.isSafeInteger(copy.baseRevision) || copy.baseRevision < -1 || (copy.baseRevision === -1) !== (copy.base === null) || typeof copy.dirty !== "boolean") throw new Error("Invalid account cache"); const target=key(owner);storage.setItem(target, JSON.stringify(copy));if(isDeletedAccount(storage,owner)){storage.removeItem(target);throw new Error("Account deleted");} },
  };
}
/** RLS enforces access; the RPC also compares the account identity atomically. */
export function createSupabaseGateway(client: SupabaseClient): CloudGateway {
  async function verify(owner: string) { validateOwner(owner); const {data,error} = await client.auth.getUser(); if (error) throw error; if (!data.user) throw {code:"session_not_found"}; if (!hasVerifiedGoogleIdentity(data.user) || data.user.id.toLowerCase() !== owner.toLowerCase()) throw new Error("Account changed or session unavailable"); const claims=await client.auth.getClaims(); if(claims.error)throw claims.error; if(!hasOAuthSessionClaims(claims.data?.claims,data.user.id))throw new Error("Account changed or session unavailable"); }
  return {
    async read(owner) { await verify(owner); const {data,error} = await client.from("learning_workspaces").select("revision,data").eq("user_id",owner).maybeSingle(); if (error) throw error; if (!data) return null; if (!Number.isSafeInteger(data.revision) || data.revision < 0 || !validDocument(data.data)) throw new Error("Invalid cloud document"); return {revision:data.revision,data:data.data}; },
    async compareAndSet(owner, expectedRevision, document) { await verify(owner); if (!validDocument(document) || !Number.isSafeInteger(expectedRevision) || expectedRevision < -1) throw new Error("Invalid synchronization request"); const {data,error} = await client.rpc("compare_and_set_learning_workspace", { expected_user:owner, expected_revision:expectedRevision, document }); if (error) throw error; const result = Array.isArray(data) ? data[0] : null; if (!result || typeof result.written !== "boolean" || (result.written && (!Number.isSafeInteger(result.revision) || result.revision < 0))) throw new Error("Invalid synchronization response"); return {written:result.written,revision:result.revision}; },
  };
}
/** No guest import happens here. Account copies must be created explicitly. */
export async function syncAccount(owner: string, storage: AccountStorage, cloud: CloudGateway): Promise<SyncResult> {
  validateOwner(owner);
  const local = storage.load(owner);
  if (!local) return {status:"no_local_data"};
  const remote = await cloud.read(owner);
  // Another tab may have changed the account cache while the request ran.
  if (JSON.stringify(storage.load(owner)) !== JSON.stringify(local)) return {status:"retry"};
  if (!local.dirty) {
    if (remote) storage.save(owner,{...local,baseRevision:remote.revision,base:remote.data,data:remote.data,dirty:false});
    return remote ? {status:"synced"} : {status:"retry"};
  }
  let next = local.data;
  let expected = local.baseRevision;
  if ((remote?.revision ?? -1) !== expected) {
    if (!remote) return {status:"retry"};
    if (!local.base) {
      const initial = mergeThreeWay(undefined, local.data as unknown as Json, remote.data as unknown as Json);
      if (initial.conflicts.length) return {status:"conflict",conflicts:initial.conflicts,remote};
      if (!validDocument(initial.value)) throw new Error("Invalid merged document");
      if (JSON.stringify(initial.value)===JSON.stringify(remote.data)) {storage.save(owner,{...local,baseRevision:remote.revision,base:remote.data,data:remote.data,dirty:false});return {status:"synced"};}
      next=initial.value;expected=remote.revision;
    } else {
      const merged = mergeThreeWay(local.base as unknown as Json,local.data as unknown as Json,remote.data as unknown as Json);
      if (merged.conflicts.length) return {status:"conflict", conflicts:merged.conflicts, remote};
      if (!validDocument(merged.value)) throw new Error("Invalid merged document");
      next = merged.value; expected = remote.revision;
    }
  }
  const result = await cloud.compareAndSet(owner, expected, next);
  if (!result.written || result.revision === null) return {status:"retry"};
  // Preserve edits made while the write was in flight, rebasing them on the
  // revision just committed rather than replaying an obsolete base.
  const after=storage.load(owner);
  if (JSON.stringify(after) !== JSON.stringify(local)) {
    if(after && after.baseRevision===local.baseRevision && JSON.stringify(after.base)===JSON.stringify(local.base)){
      const rebased=mergeThreeWay(local.data as unknown as Json,after.data as unknown as Json,next as unknown as Json);
      if(!rebased.conflicts.length && validDocument(rebased.value))storage.save(owner,{...after,baseRevision:result.revision,base:next,data:rebased.value,dirty:true});
    }
    return {status:"retry"};
  }
  storage.save(owner,{...local,baseRevision:result.revision,base:next,data:next,dirty:false});
  return {status:"synced"};
}
