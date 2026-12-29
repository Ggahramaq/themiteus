/* eslint-disable @typescript-eslint/no-require-imports */
// Render the same chapter content and diagrams used by the French reader.
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const { covers, css: coverCss } = require("./dim-pdf-covers.cjs");
require.extensions[".tsx"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require("../app/revision-notes/biology/notes-content.tsx");
const english = require("../app/revision-notes/dim/french/notes.en-2027.json");
const languages = [
  { code: "ru", notes: require("../app/revision-notes/dim/french/notes.ru.json"), diagrams: "dim-french-russian-diagrams", label: "Французский язык · DİM 9 класс" },
  { code: "az", notes: require("../app/revision-notes/dim/french/notes.full-az.json"), diagrams: "dim-french-azeri-diagrams", label: "Fransız dili · DİM 9-cu sinif" },
];
const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/chromium", "/usr/bin/google-chrome"].find(f => f && fs.existsSync(f));
if (!chrome) throw Error("Chrome or Chromium is required; set CHROME_PATH.");
const css = ["scripts/economics-pdf.css", "app/revision-notes/physics/physics.css", "app/revision-notes/biology/biology.css"].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n") + "\nfigure img{max-width:100%;max-height:150mm;width:auto;height:auto;object-fit:contain} figure{break-inside:avoid} table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:5px}";
const escape = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "dim-french-chapters-"));
try {
  for (const { code, notes, diagrams, label } of languages) {
    const output = path.join(root, "public", `dim-french-${code}-chapter-pdfs`);
    fs.mkdirSync(output, { recursive: true });
    if (notes.length !== english.length) throw Error(`Chapter count mismatch: ${code}`);
    for (const note of notes) {
      const slug = english[note.number - 1]?.slug;
      if (!slug) throw Error(`Invalid chapter number: ${note.number}`);
      const body = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content, diagramDirectory: diagrams })).replace(new RegExp(`/${diagrams}/([a-z0-9_-]+\\.png)`, "g"), (_, filename) => `data:image/png;base64,${fs.readFileSync(path.join(root, "public", diagrams, filename)).toString("base64")}`);
      const { front, back } = covers(code, note.title, note.number);
      const html = `<!doctype html><html lang="${code}"><head><meta charset="utf-8"><style>${css}${coverCss}</style></head><body>${front}<main><header class="article-header"><p class="eyebrow">${escape(label)}</p><h1>${escape(note.title)}</h1></header>${body}</main>${back}</body></html>`;
      const input = path.join(temp, "note.html"), pdf = path.join(output, `${slug}.pdf`);
      fs.writeFileSync(input, html);
      const result = spawnSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--disable-dev-shm-usage", "--no-first-run", "--no-pdf-header-footer", `--user-data-dir=${path.join(temp, "profile")}`, `--print-to-pdf=${pdf}`, pathToFileURL(input).href], { encoding: "utf8", timeout: 120000, windowsHide: true });
      if (result.error || result.status !== 0 || !fs.existsSync(pdf) || fs.statSync(pdf).size < 5000) throw Error(`PDF generation failed for ${code}/${slug}: ${result.error || result.stderr}`);
      console.log(`${code}: ${note.number}/${notes.length}`);
    }
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
