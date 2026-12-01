// Import manually reviewed metadata. This script does not access PapaCambridge.
// Usage: node scripts/import-past-papers.mjs path/to/reviewed-records.json
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const codes = { biology: ["0610", "0970"], economics: ["0455", "0987"], "computer-science": ["0478", "0984"], physics: ["0625", "0972"] };
const sessions = new Set(["march", "june", "november", "specimen"]);
const types = new Set(["qp", "ms", "er", "gt", "specimen", "ci", "insert", "other"]);
const input = process.argv[2];
if (!input) throw new Error("Provide a JSON file of manually verified records.");
const records = JSON.parse(fs.readFileSync(input, "utf8"));
if (!Array.isArray(records)) throw new Error("Input must be an array.");
const urls = new Set();
const filenames = new Set();
for (const [i, p] of records.entries()) {
  const fail = message => { throw new Error(`Record ${i + 1}: ${message}`); };
  if (!p || !codes[p.subject]?.includes(p.code)) fail("unknown subject or syllabus code");
  if (!Number.isInteger(p.year) || p.year < 1900 || p.year > 2100 || !sessions.has(p.session) || !types.has(p.type)) fail("invalid year, session or type");
  if (![p.paper, p.variant].every(n => n === null || (Number.isInteger(n) && n > 0))) fail("paper and variant must be positive integers or null");
  if (typeof p.filename !== "string" || !p.filename.startsWith(`${p.code}_`) || /[\\/]/.test(p.filename)) fail("filename must start with the syllabus code");
  let url;
  try { url = new URL(p.url); } catch { fail("invalid URL"); }
  if (url.protocol !== "https:" || url.hostname !== "pastpapers.papacambridge.com" || !url.pathname.startsWith("/viewer/") || url.username || url.password) fail("expected a PapaCambridge viewer URL");
  if (urls.has(url.href) || filenames.has(`${p.subject}:${p.filename.toLowerCase()}`)) fail("duplicate URL or filename");
  urls.add(url.href);
  filenames.add(`${p.subject}:${p.filename.toLowerCase()}`);
}
const destination = fileURLToPath(new URL("../app/past-papers/papers.json", import.meta.url));
fs.writeFileSync(destination, JSON.stringify(records, null, 2) + "\n");
console.log(`Imported ${records.length} records. Review availability and destinations independently; this script performs no network verification.`);
