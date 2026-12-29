import { createAccountStorage, type CloudDocument, type CloudGateway, type LocalAccountCopy } from "./cloud";
import type { Json } from "./merge";
import { normalizeDocumentHistory } from "./practice-history";
import { isDeletedAccount } from "./account-deletion";

const fields: Record<string, ["workspace" | "insights" | "tester" | "preferences", string | null, boolean]> = {
  "themiteus-learning-workspace-v1": ["workspace", null, true],
  "themiteus-learning-insights-v1": ["insights", null, true],
  "themiteus-mark-scheme-history-v1": ["tester", "history", true],
  "themiteus-language": ["preferences", "language", false],
  "themiteus-theme": ["preferences", "theme", false],
};
export const synchronizedKeys = Object.keys(fields);
export const legacyMigrationKey=(owner:string)=>`themiteus-account-v1-migrated:${owner.toLowerCase()}`;
const localFields: Record<string, [string, boolean]> = {
  "themiteus-topical-practice-session-v1": ["topicalPracticeSession", true],
  "themiteus-topical-private-0478-session-v1": ["private0478Session", true],
  "themiteus-mark-scheme-draft-v1": ["draft", true],
  "themiteus-mark-scheme-session-v1": ["session", true],
  "themiteus-mark-scheme-browsing-v1": ["browsing", false],
  "themiteus-sat-calculator-v1": ["satCalculator", true],
  "themiteus-study-timer-v1": ["studyTimer", true],
  "themiteus-focus-timer-v1": ["focusTimer", true],
};
const empty = (): CloudDocument => ({ schemaVersion: 1, workspace: {}, insights: {}, preferences: {}, tester: {} });
function readValue(doc: CloudDocument, key: string): string | null {
  const field = fields[key]; if (!field) throw new Error("Unsupported account storage key");
  const [section, name, json] = field;
  const value = name === null ? doc[section] : doc[section][name];
  if (value === undefined || value === null || (name === null && Object.keys(value as object).length === 0)) return null;
  return json ? JSON.stringify(value) : typeof value === "string" ? value : null;
}
function writeValue(doc: CloudDocument, key: string, raw: string | null): CloudDocument {
  const field = fields[key]; if (!field) throw new Error("Unsupported account storage key");
  const [section, name, json] = field;
  const next = structuredClone(doc);
  const value: Json = raw === null ? null : json ? JSON.parse(raw) as Json : raw;
  if (name === null) {
    if (value !== null && (typeof value !== "object" || Array.isArray(value))) throw new Error("Invalid learning data");
    next[section] = (value ?? {}) as Record<string, Json>;
  } else if (value === null) delete next[section][name];
  else next[section][name] = value;
  return next;
}

/** Convert only already account-prefixed data. Guest keys are never read. */
export function accountAdapter(storage: Storage, notify: () => void,slot?:string) {
  const copies = createAccountStorage(storage,slot);
  const writeLocal=(owner:string,key:string,value:string)=>{if(isDeletedAccount(storage,owner))throw Error("Account deleted");storage.setItem(key,value);if(isDeletedAccount(storage,owner)){storage.removeItem(key);throw Error("Account deleted");}};
  return {
    copies,
    get(owner: string, key: string) { if(isDeletedAccount(storage,owner))throw new Error("Account deleted"); if(localFields[key])return storage.getItem(`themiteus-user:${owner.toLowerCase()}:${key}`); const copy = copies.load(owner); if (!copy) throw new Error("Account storage not initialized"); return readValue(copy.data, key); },
    set(owner: string, key: string, value: string | null) {
      if(isDeletedAccount(storage,owner))throw new Error("Account deleted");
      if(localFields[key]){const target=`themiteus-user:${owner.toLowerCase()}:${key}`;if(value===null)storage.removeItem(target);else storage.setItem(target,value);if(isDeletedAccount(storage,owner)){storage.removeItem(target);throw new Error("Account deleted");}return;}
      const copy = copies.load(owner); if (!copy) throw new Error("Account storage not initialized");
      if (readValue(copy.data, key) === value) return;
      copies.save(owner, { ...copy, data: writeValue(copy.data, key, value), dirty: true });
      notify();
    },
    async initialize(owner: string, gateway: CloudGateway) {
      if(isDeletedAccount(storage,owner))throw new Error("Account deleted");
      let local = copies.load(owner);
      if(!local && slot && !storage.getItem(legacyMigrationKey(owner))){const legacy=createAccountStorage(storage).load(owner);if(legacy){copies.save(owner,legacy);local=legacy;}}
      if(local && !storage.getItem(`themiteus-user:${owner.toLowerCase()}:local-fields-migrated-v1`)){
        const data=structuredClone(local.data);
        for(const [key,[field,json]] of Object.entries(localFields)){
          const target=`themiteus-user:${owner.toLowerCase()}:${key}`;const value=data.tester[field];
          if(value!==undefined && value!==null && storage.getItem(target)===null)writeLocal(owner,target,json?JSON.stringify(value):String(value));
          const baseline=local.base?.tester[field];if(baseline===undefined)delete data.tester[field];else data.tester[field]=baseline;
        }
        local={...local,data};copies.save(owner,local);
        writeLocal(owner,`themiteus-user:${owner.toLowerCase()}:local-fields-migrated-v1`,"1");
      }
      if (!local) {
        let data = empty(); let found = false;
        for (const key of synchronizedKeys) { const raw = storage.getItem(`themiteus-user:${owner.toLowerCase()}:${key}`); if (raw !== null) { data = writeValue(data, key, raw); found = true; } }
        if (found) { local = {version:1,owner,baseRevision:-1,base:null,data,dirty:true}; copies.save(owner, local); }
      }
      const normalizeLocal = () => { const saved=copies.load(owner); if(!saved)return; const data=normalizeDocumentHistory(saved.data); if(data!==saved.data)copies.save(owner,{...saved,data,dirty:true}); };
      normalizeLocal();
      let remote;
      try { remote = await gateway.read(owner); }
      catch (error) { if (!local) throw error; return "offline" as const; }
      if(isDeletedAccount(storage,owner))throw new Error("Account deleted");
      if (!local) {
        const copy: LocalAccountCopy = remote ? {version:1,owner,baseRevision:remote.revision,base:remote.data,data:remote.data,dirty:false} : {version:1,owner,baseRevision:-1,base:null,data:empty(),dirty:false};
        copies.save(owner, copy);
      }
      normalizeLocal();
      // Preserve older cloud-stored temporary data locally, without deleting it from the cloud document.
      const saved = copies.load(owner);
      const migrated=`themiteus-user:${owner.toLowerCase()}:local-fields-migrated-v1`;
      if(saved && !storage.getItem(migrated)){for(const [key,[field,json]] of Object.entries(localFields)){const target=`themiteus-user:${owner.toLowerCase()}:${key}`;const value=saved.data.tester[field];if(storage.getItem(target)===null && value!==undefined && value!==null)writeLocal(owner,target,json?JSON.stringify(value):String(value));}writeLocal(owner,migrated,"1");}
      return "online" as const;
    },
  };
}
