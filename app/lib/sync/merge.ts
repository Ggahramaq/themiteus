/** Three-way merge; identifiable collections merge by ID, genuine conflicts remain explicit. */
export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
import { normalizePracticeHistory } from "./practice-history";
export type MergeConflict = { path: string; base: Json | undefined; local: Json | undefined; remote: Json | undefined };
export type MergeResult = { value: Json | undefined; conflicts: MergeConflict[] };
function canonical(value: Json | undefined): string {
  if (value === undefined) return "undefined";
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
  return JSON.stringify(value);
}
function equal(a: Json | undefined, b: Json | undefined) { return canonical(a) === canonical(b); }
function object(value: Json | undefined): value is { [key: string]: Json } { return !!value && typeof value === "object" && !Array.isArray(value); }
export function mergeThreeWay(base: Json | undefined, local: Json | undefined, remote: Json | undefined, path = "", choices:Record<string,"local"|"remote">={}): MergeResult {
  if (path === "/tester/history") {
    if (Array.isArray(base)) base = normalizePracticeHistory(base);
    if (Array.isArray(local)) local = normalizePracticeHistory(local);
    if (Array.isArray(remote)) remote = normalizePracticeHistory(remote);
  }
  if (equal(local, remote)) return { value: local, conflicts: [] };
  if (equal(base, local)) return { value: remote, conflicts: [] };
  if (equal(base, remote)) return { value: local, conflicts: [] };
  const identified=["/tester/history","/workspace/tasks","/workspace/sessions","/workspace/mistakes","/insights/papers"].includes(path);
  const stringSet=["/workspace/subjects","/workspace/prioritySubjects","/workspace/bookmarks","/workspace/shortcuts"].includes(path);
  if(stringSet && (base===undefined || Array.isArray(base)) && Array.isArray(local) && Array.isArray(remote) && [...(Array.isArray(base)?base:[]),...local,...remote].every(item=>typeof item==="string")){
    const b=new Set(base as string[]|undefined),l=new Set(local as string[]),r=new Set(remote as string[]);const values=new Set([...l,...r,...b]);const result:string[]=[];
    for(const item of values){const present=l.has(item)===r.has(item)?l.has(item):l.has(item)===b.has(item)?r.has(item):l.has(item);if(present)result.push(item);}return {value:result,conflicts:[]};
  }
  if(identified && (base === undefined || Array.isArray(base)) && Array.isArray(local) && Array.isArray(remote)) {
    const index=(items:Json[])=>{const counts=new Map<string,number>();const map=new Map<string,Json>();for(const item of items){const id=object(item)&&typeof item.id==="string"?`id:${item.id}`:`legacy:${canonical(item)}`;const n=counts.get(id)??0;counts.set(id,n+1);map.set(`${id}:${n}`,item);}return map;};
    const b=index(Array.isArray(base) ? base : []),l=index(local),r=index(remote),keys=new Set([...l.keys(),...r.keys(),...b.keys()]);const value:Json[]=[];const conflicts:MergeConflict[]=[];
    for(const key of keys){const child=mergeThreeWay(b.get(key),l.get(key),r.get(key),`${path}/${encodeURIComponent(key)}`,choices);if(child.value!==undefined)value.push(child.value);conflicts.push(...child.conflicts);}
    return {value,conflicts};
  }
  if ((base === undefined || object(base)) && object(local) && object(remote)) {
    const ancestor=object(base)?base:{};
    const value: { [key: string]: Json } = {};
    const conflicts: MergeConflict[] = [];
    const keys = new Set([...Object.keys(ancestor), ...Object.keys(local), ...Object.keys(remote)]);
    for (const key of keys) {
      const child = mergeThreeWay(ancestor[key], local[key], remote[key], `${path}/${key.replace(/~/g,"~0").replace(/\//g,"~1")}`,choices);
      if (child.value !== undefined) Object.defineProperty(value, key, { value: child.value, enumerable: true, writable: true, configurable: true });
      conflicts.push(...child.conflicts);
    }
    return { value, conflicts };
  }
  const conflictPath=path || "/";const choice=choices[conflictPath];
  return choice ? {value:choice==="local"?local:remote,conflicts:[]} : { value: local, conflicts: [{ path:conflictPath, base, local, remote }] };
}
