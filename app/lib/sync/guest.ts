import type { CloudDocument, CloudRow } from "./cloud";
import type { Json } from "./merge";
import { mergeThreeWay } from "./merge";
import { validDocument } from "./cloud";
import { normalizePracticeHistory } from "./practice-history";

type Reader = Pick<Storage, "getItem">;
export type GuestSnapshot = { document: CloudDocument; sourceKeys: string[] };
const rootObject = (value: unknown): value is Record<string, Json> => !!value && typeof value === "object" && !Array.isArray(value);
/** Explicit preview only: never removes or mutates the guest's local data. */
export function readGuestSnapshot(storage: Reader): GuestSnapshot {
  const sourceKeys: string[] = [];
  function readJson(key: string, fallback: Json): Json { const raw = storage.getItem(key); if (raw === null) return fallback; sourceKeys.push(key); try { return JSON.parse(raw) as Json; } catch { throw new Error(`Cannot read ${key}; guest data has been retained`); } }
  const workspace = readJson("themiteus-learning-workspace-v1", {});
  const insights = readJson("themiteus-learning-insights-v1", {});
  if (!rootObject(workspace) || !rootObject(insights)) throw new Error("Invalid guest data; nothing was removed");
  const history = readJson("themiteus-mark-scheme-history-v1", []);
  const tester = { history: Array.isArray(history) ? normalizePracticeHistory(history) : history };
  return {document:{schemaVersion:1,workspace,insights,preferences:{},tester},sourceKeys};
}
/** Existing account data is never automatically replaced by an import. */
export function previewGuestImport(snapshot: GuestSnapshot, remote: CloudRow | null): {status:"ready"; document:CloudDocument} | {status:"needs_review"; guest:CloudDocument; account:CloudDocument} {
  return remote ? {status:"needs_review",guest:snapshot.document,account:remote.data} : {status:"ready",document:snapshot.document};
}
/** Import only unscoped guest data, preserving account values at every conflict. */
export function prepareGuestImport(snapshot:GuestSnapshot,account:CloudDocument){
  const initial=mergeThreeWay(undefined,snapshot.document as unknown as Json,account as unknown as Json);
  const choices=Object.fromEntries(initial.conflicts.map(conflict=>[conflict.path,"remote" as const]));
  const resolved=mergeThreeWay(undefined,snapshot.document as unknown as Json,account as unknown as Json,"",choices);
  if(resolved.conflicts.length || !validDocument(resolved.value))throw new Error("Invalid guest import");
  return {document:resolved.value,conflicts:initial.conflicts};
}
