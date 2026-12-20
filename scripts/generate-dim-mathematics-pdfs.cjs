/* eslint-disable @typescript-eslint/no-require-imports */
// Generate chapter and complete-subject PDFs from the same renderer as the reader.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
const output = process.env.DIM_MATH_PDF_OUTPUT ? path.resolve(process.env.DIM_MATH_PDF_OUTPUT) : path.join(root, 'public/dim-mathematics-pdfs');
const topics = require('../app/revision-notes/dim/math/topics.json');
const notes = require('../app/revision-notes/dim/math/notes.json');
const inputs = ['app/revision-notes/dim/math/notes.json', 'app/revision-notes/dim/math/topics.json', 'app/revision-notes/dim/math/notes-content.tsx', 'app/revision-notes/dim/math/notes.css', 'app/revision-notes/physics/physics.css', 'app/fonts/geist-latin.woff2', 'scripts/economics-pdf.css', 'scripts/generate-dim-mathematics-pdfs.cjs', 'public/assets/themiteus-prep-logo-dark.png', ...fs.readdirSync(path.join(root, 'public/dim-math-new-diagrams')).filter(f => f.endsWith('.png')).sort().map(f => `public/dim-math-new-diagrams/${f}`)];
function digest() {
  const hash = crypto.createHash('sha256');
  for (const file of inputs) { const data = fs.readFileSync(path.join(root, file)); hash.update(file).update(/\.(?:json|tsx|css|cjs)$/.test(file) ? data.toString('utf8').replace(/\r\n/g, '\n') : data); }
  return hash.digest('hex');
}
function check() {
  let manifest; try { manifest = JSON.parse(fs.readFileSync(path.join(output, 'manifest.json'), 'utf8')); } catch { throw Error('DIM Mathematics PDFs are missing. Run npm run pdf:dim-mathematics.'); }
  if (manifest.sourceHash !== digest() || manifest.count !== topics.length) throw Error('DIM Mathematics PDFs are out of date. Run npm run pdf:dim-mathematics.');
  for (const slug of [...topics.map(topic => topic.slug), 'full-subject']) {
    let data; try { data = fs.readFileSync(path.join(output, slug + '.pdf')); } catch { throw Error(`Missing DIM Mathematics PDF: ${slug}`); }
    if (data.length < 5000 || data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes(Buffer.from('%%EOF'))) throw Error(`Invalid PDF: ${slug}`);
  }
  console.log(`${topics.length} DIM Mathematics chapter PDFs and the complete-subject PDF verified.`);
}
if (process.argv.includes('--check')) { try { check(); } catch (error) { console.error(error.message); process.exitCode = 1; } return; }
require.extensions['.tsx'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require('../app/revision-notes/dim/math/notes-content.tsx');
const css = fs.readFileSync(path.join(root, 'scripts/economics-pdf.css'), 'utf8').replace('IGCSE ECONOMICS', 'DIM YEAR 9 MATHEMATICS') + fs.readFileSync(path.join(root, 'app/revision-notes/physics/physics.css'), 'utf8') + fs.readFileSync(path.join(root, 'app/revision-notes/dim/math/notes.css'), 'utf8') + '.dim-math-supplied-diagram img{max-height:180mm}.dim-math-supplied-diagram figcaption{color:#667085}.dim-complete-topic{break-before:page}.dim-complete-topic h1{break-after:avoid}';
const font = fs.readFileSync(path.join(root, 'app/fonts/geist-latin.woff2')).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/assets/themiteus-prep-logo-dark.png')).toString('base64');
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function article(note) {
  return renderToStaticMarkup(React.createElement(NotesContent, { content: note.content })).replace(/\/dim-math-new-diagrams\/([a-z0-9_-]+\.png)/g, (_, filename) => `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/dim-math-new-diagrams', filename)).toString('base64')}`);
}
function html(title, subtitle, body) {
  const safeTitle = esc(title), safeSubtitle = esc(subtitle);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${safeTitle} | DIM Year 9 Mathematics | Themiteus Prep</title><style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}:root{--brand:#3455e8}${css}</style></head><body><section class="cover"><div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div><div class="cover-rule"></div><p class="cover-kicker">DIM Year 9 Mathematics · 2027</p><h1>${safeTitle}</h1><p class="cover-subtitle">${safeSubtitle}</p><div class="cover-bottom"><span>Understand the concepts. Master the exam.</span><span>themiteus.study</span></div></section><main>${body}</main></body></html>`;
}
const chrome = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome'].find(file => file && fs.existsSync(file));
if (!chrome) throw Error('Chrome or Chromium is required; set CHROME_PATH.');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dim-mathematics-pdf-'));
fs.mkdirSync(output, { recursive: true });
function print(slug, document) {
  const file = path.join(temp, 'note.html'), pdf = path.join(output, slug + '.pdf');
  fs.writeFileSync(file, document);
  const result = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-pdf-header-footer', '--user-data-dir=' + path.join(temp, 'profile'), '--print-to-pdf=' + pdf, pathToFileURL(file).href], { encoding: 'utf8', timeout: 120000, windowsHide: true });
  if (result.error || result.status !== 0 || !fs.existsSync(pdf)) throw Error(`PDF generation failed for ${slug}: ${result.error || result.stderr}`);
}
const articles = notes.map((note, i) => { if (note.slug !== topics[i].slug) throw Error(`Topic and note mismatch: ${note.slug}`); return article(note); });
for (let i = 0; i < topics.length; i++) {
  const topic = topics[i];
  print(topic.slug, html(topic.title, `Topic ${topic.number} revision notes`, `<header class="article-header"><p class="eyebrow">Mathematics / Topic ${topic.number}</p><h1>${esc(topic.title)}</h1></header>${articles[i]}`));
  console.log(`${i + 1}/${topics.length} ${topic.title}`);
}
const complete = topics.map((topic, i) => `<section class="dim-complete-topic"><h1>Topic ${topic.number}. ${esc(topic.title)}</h1>${articles[i]}</section>`).join('');
print('full-subject', html('Mathematics revision notes', 'Complete subject · 2027', complete));
fs.writeFileSync(path.join(output, 'manifest.json'), JSON.stringify({ sourceHash: digest(), count: topics.length }, null, 2) + '\n');
check();
