// Convert manually verified PapaCambridge viewer links to the existing JSON index format.
// Usage: node scripts/prepare-manual-paper-import.mjs input.tsv output.json
import fs from "node:fs";

const [input, output] = process.argv.slice(2);
if (!input || !output) throw new Error("Usage: node scripts/prepare-manual-paper-import.mjs input.tsv output.json");
const codes = { "0610": "biology", "0970": "biology", "0455": "economics", "0987": "economics", "0478": "computer-science", "0984": "computer-science", "0625": "physics", "0972": "physics" };
const sessions = { m: "march", s: "june", w: "november" };
const types = { qp: "qp", ms: "ms", gt: "gt", er: "er", ci: "ci", in: "insert" };
const existing = JSON.parse(fs.readFileSync(new URL("../app/past-papers/papers.json", import.meta.url), "utf8"));
const byFilename = new Map(existing.map(p => [`${p.subject}:${p.filename.toLowerCase()}`, p]));
let count = 0;
for (const [index, line] of fs.readFileSync(input, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/).entries()) {
  if (!line.trim() || line.trimStart().startsWith("#")) continue;
  const parts = line.split("\t").map(s => s.trim());
  if (parts.length !== 2) throw new Error(`Line ${index + 1}: enter filename, a TAB, then viewer URL`);
  const [filename, rawUrl] = parts;
  const match = filename.match(/^(\d{4})_([msw])(\d{2})_(qp|ms|gt|er|ci|in)(?:_(\d{1,2}))?\.pdf$/i);
  if (!match || !codes[match[1]]) throw new Error(`Line ${index + 1}: unsupported filename; enter this record manually as JSON instead`);
  const [, code, letter, yy, kind, component] = match;
  let url;
  try { url = new URL(rawUrl); } catch { throw new Error(`Line ${index + 1}: invalid URL`); }
  if (url.protocol !== "https:" || url.hostname !== "pastpapers.papacambridge.com" || !url.pathname.startsWith("/viewer/") || url.username || url.password) throw new Error(`Line ${index + 1}: expected a PapaCambridge viewer URL`);
  const lowered = kind.toLowerCase();
  const paperComponent = component && !["gt", "er"].includes(lowered) ? component : null;
  const p = { subject: codes[code], code, year: 2000 + Number(yy), session: sessions[letter.toLowerCase()], paper: paperComponent ? Number(paperComponent[0]) : null, variant: paperComponent?.length === 2 ? Number(paperComponent[1]) : null, type: types[lowered], filename, url: url.href };
  if (p.paper === 0 || p.variant === 0) throw new Error(`Line ${index + 1}: ambiguous paper component; enter this record manually as JSON instead`);
  const key = `${p.subject}:${p.filename.toLowerCase()}`;
  const previous = byFilename.get(key);
  if (previous && previous.url !== p.url) throw new Error(`Line ${index + 1}: filename already exists with a different URL; review it manually`);
  if (!previous) { byFilename.set(key, p); count++; }
}
const records = [...byFilename.values()];
if (new Set(records.map(p => p.url)).size !== records.length) throw new Error("Duplicate viewer URL for different files; review the input");
fs.writeFileSync(output, JSON.stringify(records, null, 2) + "\n");
console.log(`Prepared ${records.length} records (${count} new). Verify all input links and metadata before importing.`);
