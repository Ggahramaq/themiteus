/* eslint-disable @typescript-eslint/no-require-imports */
// Print the same rendered Markdown used by the French notes page.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, "..");
const output = path.join(root, "public/dim-french-pdfs");
const pdf = path.join(output, "morphology.pdf");
const manifestPath = path.join(output, "manifest.json");
const inputs = [
  "app/revision-notes/dim/french/source/french-morphology.md",
  "app/revision-notes/dim/french/notes.json",
  "scripts/build-dim-french-notes.cjs",
  "scripts/build-dim-azerbaijani-notes.cjs",
  "scripts/vendor/marked/marked.cjs",
  "scripts/generate-dim-french-pdf.cjs",
];
function hash() {
  const digest = crypto.createHash("sha256");
  for (const input of inputs) digest.update(input).update(fs.readFileSync(path.join(root, input), "utf8").replace(/\r\n/g, "\n"));
  return digest.digest("hex");
}
if (process.argv.includes("--check")) {
  const build = spawnSync(process.execPath, [path.join(root, "scripts/build-dim-french-notes.cjs"), "--check"], { encoding: "utf8" });
  if (build.status !== 0) throw Error(build.stderr || "French notes check failed.");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const content = fs.readFileSync(pdf);
  if (manifest.sourceHash !== hash() || content.length < 5000 || content.subarray(0, 5).toString() !== "%PDF-" || !content.subarray(-1024).includes(Buffer.from("%%EOF"))) throw Error("French PDF is missing, invalid or out of date. Run npm run pdf:dim-french.");
  console.log("DIM French Markdown and PDF verified.");
  return;
}

const chrome = [process.env.CHROME_PATH, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe", "/usr/bin/chromium", "/usr/bin/google-chrome"].find((file) => file && fs.existsSync(file));
if (!chrome) throw Error("Chrome or Chromium is required; set CHROME_PATH.");
const content = require("../app/revision-notes/dim/french/notes.json").morphology;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "dim-french-pdf-"));
fs.mkdirSync(output, { recursive: true });
const css = `
  @page { size: A4; margin: 18mm 16mm; }
  body { font-family: Arial, sans-serif; font-size: 10pt; line-height: 1.5; color: #222b3c; }
  h1, h2, h3 { color: #17213b; line-height: 1.25; break-after: avoid; }
  h1 { font-size: 21pt; } h2 { margin-top: 22pt; font-size: 16pt; } h3 { font-size: 12pt; }
  p { margin: 8pt 0; orphans: 3; widows: 3; } a { color: #3455e8; } li { margin: 3pt 0; }
  blockquote { border-left: 3px solid #3455e8; padding-left: 10pt; margin-left: 0; }
  table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 8.5pt; line-height: 1.35; }
  th, td { border: .5pt solid #c8ceda; padding: 5pt; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  th { background: #eef1fc; } thead { display: table-header-group; } tr { break-inside: avoid; }
  .note-table-wrap { margin: 12pt 0; } .brand { color: #3455e8; font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; }
  .note-anchor { display: block; } code { font-family: Consolas, monospace; overflow-wrap: anywhere; }
  * { box-sizing: border-box; } html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
`;
const file = path.join(temp, "french-morphology.html");
fs.writeFileSync(file, `<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>La Morphologie | French | DIM Year 9</title><style>${css}</style></head><body><p class="brand">Themiteus Prep · DIM Year 9 · French</p>${content}</body></html>`, "utf8");
const result = spawnSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage", "--no-first-run", "--no-pdf-header-footer", `--user-data-dir=${path.join(temp, "profile")}`, `--print-to-pdf=${pdf}`, pathToFileURL(file).href], { encoding: "utf8", timeout: 120000, windowsHide: true });
if (result.error || result.status !== 0 || !fs.existsSync(pdf) || fs.statSync(pdf).size < 5000) throw Error(`French PDF generation failed: ${result.error || result.stderr}`);
fs.writeFileSync(manifestPath, JSON.stringify({ sourceHash: hash(), count: 1 }, null, 2) + "\n");
console.log(`French morphology PDF generated: ${fs.statSync(pdf).size} bytes.`);
