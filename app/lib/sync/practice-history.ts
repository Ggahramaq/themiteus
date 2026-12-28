import type { Json } from "./merge";

function canonical(value: Json): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") return `{${Object.keys(value).sort().map(key => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
  return JSON.stringify(value);
}

// Two independent 64-bit FNV streams give a stable, non-secret identifier without
// putting a student's answer into the ID. Duplicate identical attempts get separate suffixes.
function fingerprint(value: string) {
  let a = BigInt("14695981039346656037"), b = BigInt("7809847782465536322");
  const prime = BigInt("1099511628211");
  for (let i = 0; i < value.length; i++) {
    const c = BigInt(value.charCodeAt(i));
    a = BigInt.asUintN(64, (a ^ c) * prime);
    b = BigInt.asUintN(64, (b ^ c) * prime);
  }
  return `${a.toString(16).padStart(16,"0")}${b.toString(16).padStart(16,"0")}`;
}

export function normalizePracticeHistory(history: Json[]): Json[] {
  const counts = new Map<string, number>();
  const used = new Set(history.flatMap(item => item && typeof item === "object" && !Array.isArray(item) && typeof item.id === "string" ? [item.id] : []));
  return history.map(item => {
    if (!item || typeof item !== "object" || Array.isArray(item) || (typeof item.id === "string" && item.id)) return item;
    // Question and completion time are the stable identity of an old attempt;
    // editable answers and marks must not change its ID between devices.
    const identity = typeof item.questionId === "string" && typeof item.completedAt === "string"
      ? canonical({questionId:item.questionId,completedAt:item.completedAt})
      : canonical(item);
    const key = fingerprint(identity);
    let occurrence = counts.get(key) ?? 0;
    while (used.has(`legacy-v1-${key}-${occurrence}`)) occurrence++;
    counts.set(key, occurrence + 1);
    const id = `legacy-v1-${key}-${occurrence}`;
    used.add(id);
    return { ...item, id };
  });
}

export function normalizeDocumentHistory<T extends {tester: {[key: string]: Json}}>(document: T): T {
  const history = document.tester.history;
  if (!Array.isArray(history)) return document;
  const normalized = normalizePracticeHistory(history);
  return JSON.stringify(normalized) === JSON.stringify(history) ? document : { ...document, tester: { ...document.tester, history: normalized } };
}
