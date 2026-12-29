/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), os = require("node:os"), ts = require("typescript"), React = require("react");
const { covers, css: coverCss } = require("./dim-pdf-covers.cjs");
const { renderToStaticMarkup } = require("react-dom/server"), { spawnSync } = require("node:child_process"), { pathToFileURL } = require("node:url");
const root = path.resolve(__dirname, ".."), subject = process.argv[2];
const configs = {
  math: { dir: "math", renderer: "app/revision-notes/dim/math/notes-content.az-full.tsx", images: "dim-math-azeri-diagrams", output: "dim-mathematics-pdfs/az-full", combined: "dim-math-az.pdf", title: "Riyaziyyat", css: "app/revision-notes/dim/math/notes.css" },
  azerbaijani: { dir: "azerbaijan-language", renderer: "app/revision-notes/biology/notes-content.tsx", images: "dim-azerbaijan-azeri-diagrams", output: "dim-azerbaijani-pdfs/az-full", combined: "dim-azerbaijan-language-az.pdf", title: "Azərbaycan dili", css: "app/revision-notes/biology/biology.css" }
};
const config = configs[subject]; if (!config) throw Error("Specify math or azerbaijani.");
require.extensions[".tsx"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require(path.join(root, config.renderer)), notes = require(path.join(root, "app/revision-notes/dim", config.dir, "notes.full-az.json"));
const css = ["scripts/economics-pdf.css", "app/revision-notes/physics/physics.css", config.css].map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n").replace("IGCSE ECONOMICS", "DIM YEAR 9");
const escape = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function html(chapters) {
  const all = chapters.length > 1, title = all ? config.title + " - tam konspekt" : chapters[0].title;
  const toc = all ? `<section class="toc"><h1>Mündəricat</h1><ol>${chapters.map(c => `<li><a href="#chapter-${c.number}">${escape(c.title)}</a></li>`).join("")}</ol></section>` : "";
  const sections = chapters.map(c => `<section class="chapter" id="chapter-${c.number}"><header class="article-header"><p class="eyebrow">DİM · 9 · Mövzu ${c.number}</p><h1>${escape(c.title)}</h1></header>${renderToStaticMarkup(React.createElement(NotesContent, { content: c.content, diagramDirectory: config.images })).replace(new RegExp("/" + config.images + "/([a-z0-9_-]+\\.png)", "g"), (_, file) => "data:image/png;base64," + fs.readFileSync(path.join(root, "public", config.images, file)).toString("base64"))}</section>`).join("");
  return `<!doctype html><html lang="az"><meta charset="utf-8"><title>${escape(title)}</title><style>${css}:root{--brand:#3455e8;--muted:#667085}body{font-family:Arial,sans-serif}.chapter+.chapter,.toc{break-before:page}.toc{break-after:page}.toc li{margin:8px}.toc a{color:#243b75;text-decoration:none}.dim-math-supplied-diagram img,.biology-diagram img{max-width:100%;max-height:150mm;width:auto;height:auto;object-fit:contain}.cover h1{font-size:32pt;letter-spacing:-.025em}</style><section class="cover"><div class="cover-rule"></div><p class="cover-kicker">DİM · 9</p><h1>${escape(title)}</h1><p class="cover-subtitle">Təkrar konspekti · 2027</p><div class="cover-bottom"><span>Themiteus Prep</span><span>themiteus.study</span></div></section><main>${toc}${sections}</main></html>`;
}
const chrome = [process.env.CHROME_PATH, "C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/chromium"].find(p => p && fs.existsSync(p));
if (!chrome) throw Error("Chrome or Chromium is required.");
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "dim-ru-")), output = path.join(root, "public", config.output), combined = path.join(root, "public/revision-notes-complete", config.combined);
fs.mkdirSync(output, { recursive: true }); fs.mkdirSync(path.dirname(combined), { recursive: true });
function print(markup, dest) {
  const file = path.join(temp, "notes.html"); fs.writeFileSync(file, markup);
  const r = spawnSync(chrome, ["--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--no-pdf-header-footer", "--user-data-dir=" + path.join(temp, "profile"), "--print-to-pdf=" + dest, pathToFileURL(file).href], { encoding: "utf8", timeout: 120000, windowsHide: true });
  if (r.error || r.status !== 0 || !fs.existsSync(dest) || fs.statSync(dest).size < 5000) throw Error("PDF generation failed: " + (r.error || r.stderr));
}
for (const note of notes) {
  const { front, back } = covers("az", note.title, note.number);
  const document = html([note]).replace('</style>', coverCss + '</style>').replace(/<section class="cover">[\s\S]*?<\/section>/, front).replace('</main></html>', '</main>' + back + '</html>');
  print(document, path.join(output, note.slug + ".pdf"));
  console.log(note.number, note.slug);
}
if (!process.argv.includes("--chapters-only")) print(html(notes), combined);
console.log("Generated Azerbaijani DİM PDFs:", subject);
