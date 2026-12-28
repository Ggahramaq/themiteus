import { createAccountStorage } from "./cloud";
import { normalizeDocumentHistory } from "./practice-history";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Read only verified-owner caches. Invalid pending data aborts export instead of being silently omitted. */
export function exportLocalAccountData(storage: Storage, owner: string, activeSlot?: string) {
  if (!uuid.test(owner)) throw new Error("Invalid account identifier");
  const id = owner.toLowerCase();
  const prefix = `themiteus-account-v1:${id}`;
  const pending = [];
  for (let index = 0; index < storage.length; index++) {
    const key = storage.key(index);
    if (!key || (key !== prefix && !key.startsWith(`${prefix}:`))) continue;
    const slot = key === prefix ? undefined : key.slice(prefix.length + 1);
    if (slot && !uuid.test(slot)) continue;
    const copy = createAccountStorage(storage, slot).load(id);
    if (copy?.dirty) pending.push({ tab: slot ?? null, baseRevision: copy.baseRevision, base: copy.base ? normalizeDocumentHistory(copy.base) : null, workspace: normalizeDocumentHistory(copy.data) });
  }
  const timers: Record<string, unknown> = {};
  for (const key of ["themiteus-study-timer-v1", "themiteus-focus-timer-v1"]) {
    const value = storage.getItem(`themiteus-user:${id}:${key}`);
    if (value !== null) timers[key] = JSON.parse(value);
  }
  const active = activeSlot ? createAccountStorage(storage, activeSlot).load(id) : null;
  const current = active ? { baseRevision: active.baseRevision, dirty: active.dirty, workspace: normalizeDocumentHistory(active.data) } : null;
  return { current, pending, timers };
}
