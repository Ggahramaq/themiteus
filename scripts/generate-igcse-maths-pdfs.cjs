/* eslint-disable @typescript-eslint/no-require-imports */
/* Generate the downloadable PDFs from the exact React renderer used by the reader.
   Run `npm run pdf:igcse-maths` with Chrome/Chromium installed; set CHROME_PATH if needed. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const inputs = ['app/revision-notes/maths/notes.json', 'app/revision-notes/maths/topics.json', 'app/revision-notes/biology/notes-content.tsx', 'app/fonts/geist-latin.woff2', 'scripts/economics-pdf.css', 'app/revision-notes/physics/physics.css', 'scripts/generate-igcse-maths-pdfs.cjs', 'public/assets/themiteus-prep-logo-dark.png', 'app/revision-notes/biology/biology.css', ...fs.readdirSync(path.join(root, 'public/mathematics-extended-new-diagrams')).filter(f => f.endsWith('.png')).sort().map(f => `public/mathematics-extended-new-diagrams/${f}`)];
// Git may check out text with different line endings on Windows and Linux.
// Normalize those inputs while hashing binary assets byte-for-byte.
const digest = () => { const hash = crypto.createHash('sha256'); for (const file of inputs) { const content = fs.readFileSync(path.join(root, file)); hash.update(file).update(/\.(?:json|tsx|css|cjs)$/.test(file) ? content.toString('utf8').replace(/\r\n/g, '\n') : content); } return hash.digest('hex'); };
const output = process.env.IGCSE_MATHS_PDF_OUTPUT ? path.resolve(process.env.IGCSE_MATHS_PDF_OUTPUT) : path.join(root, 'public/igcse-maths-extended-pdfs');
const topics = require(path.join(root, inputs[1]));
const notes = require(path.join(root, inputs[0]));
const manifestPath = path.join(output, 'manifest.json');
function check() {
  let manifest; try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch { throw Error('IGCSE Mathematics Extended PDFs are missing. Run npm run pdf:igcse-maths.'); }
  if (manifest.sourceHash !== digest() || manifest.count !== topics.length) throw Error('IGCSE Mathematics Extended PDFs are out of date. Run npm run pdf:igcse-maths and include the regenerated files.');
  for (const topic of topics) {
    const file = path.join(output, topic.slug + '.pdf');
    let data; try { data = fs.readFileSync(file); } catch { throw Error('Missing IGCSE Mathematics Extended PDF: ' + topic.slug); }
    if (data.length < 5000 || data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes(Buffer.from('%%EOF'))) throw Error('Invalid IGCSE Mathematics Extended PDF: ' + topic.slug);
  }
  console.log(`IGCSE Mathematics Extended PDFs: ${topics.length} current files verified.`);
}
if (process.argv.includes('--check')) { try { check(); } catch (e) { console.error(e.message); process.exitCode = 1; } return; }
require.extensions['.tsx'] = (module, filename) => { const source = fs.readFileSync(filename, 'utf8'); module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename); };
const { NotesContent } = require(path.join(root, inputs[2]));
const css = fs.readFileSync(path.join(root, 'scripts/economics-pdf.css'), 'utf8').replace('IGCSE ECONOMICS', 'IGCSE MATHEMATICS') + fs.readFileSync(path.join(root, 'app/revision-notes/physics/physics.css'), 'utf8') + fs.readFileSync(path.join(root, 'app/revision-notes/biology/biology.css'), 'utf8');
const font = fs.readFileSync(path.join(root, 'app/fonts/geist-latin.woff2')).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/assets/themiteus-prep-logo-dark.png')).toString('base64');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function html(topic, note) {
  if (!note || note.slug !== topic.slug) throw Error(`Topic and note mismatch: ${topic.slug}`);
  const title = esc(topic.title), chapter = topic.chapter ? `Chapter ${esc(topic.chapter)}` : 'Additional topic';
  const article = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content, diagramDirectory: 'mathematics-extended-new-diagrams' })).replace(/\/mathematics-extended-new-diagrams\/([a-z0-9_-]+\.png)/g, (_, filename) => `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/mathematics-extended-new-diagrams', filename)).toString('base64')}`);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title} | IGCSE Mathematics Extended | Themiteus Prep</title><meta name="author" content="Themiteus Prep"><meta name="description" content="IGCSE Mathematics Extended revision notes: ${title}"><style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}:root{--brand:#3455e8}${css}</style></head><body><section class="cover"><div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div><div class="cover-rule"></div><p class="cover-kicker">IGCSE Mathematics Extended · ${chapter}</p><h1>${title}</h1><p class="cover-subtitle">Revision notes</p><div class="cover-number">${topic.chapter ? String(topic.chapter).padStart(2,'0') : ''}</div><div class="cover-bottom"><span>Understand the concepts. Master the exam.</span><span>themiteus.study</span></div></section><main><header class="article-header"><p class="eyebrow">Mathematics / ${chapter}</p><h1>${title}</h1></header>${article}<div class="closing"><strong>Topic complete.</strong><span>Continue your revision with Themiteus Prep · themiteus.study</span></div></main></body></html>`;
}
function findChrome() {
  const candidates = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome'];
  return candidates.find(p => p && fs.existsSync(p));
}
async function main() {
  const chrome = findChrome(); if (!chrome) throw Error('Chrome or Chromium is required. Set CHROME_PATH to its executable.');
  const { spawnSync } = require('node:child_process');
  const { pathToFileURL } = require('node:url');
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'themiteus-pdf-'));
  fs.mkdirSync(output,{recursive:true});
  for (let i=0; i<topics.length; i++) {
    const htmlFile = path.join(temp, 'note.html');
    const pdfFile = path.join(output, topics[i].slug + '.pdf');
    fs.writeFileSync(htmlFile, html(topics[i], notes[i]));
    const result = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-pdf-header-footer', '--user-data-dir=' + path.join(temp, 'profile'), '--print-to-pdf=' + pdfFile, pathToFileURL(htmlFile).href], {encoding:'utf8', timeout:120000, windowsHide:true});
    if (result.error || result.status !== 0 || !fs.existsSync(pdfFile) || fs.statSync(pdfFile).size < 5000) throw Error('PDF generation failed for ' + topics[i].slug + ': ' + (result.error || result.stderr));
    console.log((i+1) + '/' + topics.length + ' ' + topics[i].title + ' (' + fs.statSync(pdfFile).size + ' bytes)');
  }
  fs.writeFileSync(manifestPath,JSON.stringify({sourceHash:digest(),count:topics.length},null,2)+'\n');
  check();
}
main().catch(e=>{console.error(e);process.exitCode=1;});
