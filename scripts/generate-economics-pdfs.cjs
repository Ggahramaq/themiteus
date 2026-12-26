/* eslint-disable @typescript-eslint/no-require-imports */
/* Generate the downloadable PDFs from the exact React renderer used by the reader.
   Run `npm run pdf:economics` with Chrome/Chromium installed; set CHROME_PATH if needed. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const russian = process.argv.includes('--ru');
const suffix = russian ? '.ru' : '';
const inputs = [`app/revision-notes/economics/notes${suffix}.json`, `app/revision-notes/economics/topics${suffix}.json`, 'app/revision-notes/economics/notes-content.tsx', 'app/fonts/geist-latin.woff2', 'scripts/economics-pdf.css', 'scripts/generate-economics-pdfs.cjs', 'public/assets/themiteus-prep-logo-dark.png', 'app/revision-notes/economics/notes.css', 'app/revision-notes/physics/physics.css', ...fs.readdirSync(path.join(root, 'public/economics-new-diagrams')).filter(f => f.endsWith('.png')).sort().map(f => `public/economics-new-diagrams/${f}`)];
// Git may check out text with different line endings on Windows and Linux.
// Normalize those inputs while hashing binary assets byte-for-byte.
const digest = () => { const hash = crypto.createHash('sha256'); for (const file of inputs) { const content = fs.readFileSync(path.join(root, file)); hash.update(file).update(/\.(?:json|tsx|css|cjs)$/.test(file) ? content.toString('utf8').replace(/\r\n/g, '\n') : content); } return hash.digest('hex'); };
const output = process.env.ECONOMICS_PDF_OUTPUT ? path.resolve(process.env.ECONOMICS_PDF_OUTPUT) : path.join(root, 'public/economics-pdfs', russian ? 'ru' : '');
const combined = process.env.ECONOMICS_PDF_OUTPUT ? path.join(output, 'economics-ru.pdf') : path.join(root, 'public/revision-notes-complete/economics-ru.pdf');
const topics = require(path.join(root, inputs[1]));
const notes = require(path.join(root, inputs[0]));
const manifestPath = path.join(output, 'manifest.json');
function check() {
  let manifest; try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch { throw Error('Economics PDFs are missing. Run npm run pdf:economics.'); }
  if (manifest.sourceHash !== digest() || manifest.count !== topics.length) throw Error('Economics PDFs are out of date. Run npm run pdf:economics and include the regenerated files.');
  const files = topics.map(topic => path.join(output, `${topic.slug}.pdf`));
  if (russian) files.push(combined);
  for (const file of files) {
    let data; try { data = fs.readFileSync(file); } catch { throw Error(`Missing Economics PDF: ${file}`); }
    if (data.length < 5000 || data.subarray(0, 5).toString() !== '%PDF-' || !data.subarray(-1024).includes(Buffer.from('%%EOF'))) throw Error(`Invalid Economics PDF: ${file}`);
  }
  console.log(`Economics PDFs (${russian ? 'RU' : 'EN'}): ${files.length} current files verified.`);
}
if (process.argv.includes('--check')) { try { check(); } catch (e) { console.error(e.message); process.exitCode = 1; } return; }
require.extensions['.tsx'] = (module, filename) => { const source = fs.readFileSync(filename, 'utf8'); module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename); };
const { NotesContent } = require(path.join(root, inputs[2]));
const css = fs.readFileSync(path.join(root, 'scripts/economics-pdf.css'), 'utf8') + fs.readFileSync(path.join(root, 'app/revision-notes/physics/physics.css'), 'utf8') + fs.readFileSync(path.join(root, 'app/revision-notes/economics/notes.css'), 'utf8') + `.economics-supplied-diagram img{max-height:180mm}.economics-supplied-diagram figcaption{color:#667085}`;
const font = fs.readFileSync(path.join(root, 'app/fonts/geist-latin.woff2')).toString('base64');
const logo = fs.readFileSync(path.join(root, 'public/assets/themiteus-prep-logo-dark.png')).toString('base64');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderArticle(note) {
  return renderToStaticMarkup(React.createElement(NotesContent, { content: note.content })).replace(/\/economics-new-diagrams\/([a-z0-9_-]+\.png)/g, (_, filename) => `data:image/png;base64,${fs.readFileSync(path.join(root, 'public/economics-new-diagrams', filename)).toString('base64')}`);
}
function russianHtml(allTopics, allNotes) {
  const complete = allTopics.length > 1;
  const title = complete ? 'Экономика — полный конспект' : allTopics[0].title;
  const chapter = complete ? 'Темы 1–6' : `Тема ${allTopics[0].number}`;
  const sections = allTopics.map((topic, i) => {
    if (allNotes[i]?.slug !== topic.slug) throw Error('Topic and note mismatch: ' + topic.slug);
    return `<section class="russian-topic" id="topic-${topic.number}"><header class="article-header"><p class="eyebrow">Экономика / Тема ${topic.number}</p><h1>${esc(topic.title)}</h1></header>${renderArticle(allNotes[i])}</section>`;
  }).join('');
  const toc = complete ? `<section class="russian-toc"><h1>Содержание</h1><ol>${allTopics.map(topic => `<li><a href="#topic-${topic.number}">${esc(topic.title)}</a></li>`).join('')}</ol></section>` : '';
  return `<!doctype html><html lang="ru"><head><meta charset="utf-8"><title>${esc(title)} | Themiteus Prep</title><meta name="author" content="Themiteus Prep"><style>:root{--brand:#3455e8;--muted:#667085;--surface-accent:#f4f6ff}${css}body{font-family:Arial,sans-serif}.russian-topic+.russian-topic,.russian-toc{break-before:page}.russian-toc{break-before:auto;break-after:page}.russian-toc h1{color:#172554}.russian-toc li{margin:12px 0}.russian-toc a{color:#243b75;text-decoration:none}.cover h1{font-size:32pt;letter-spacing:-.025em}@page{@top-left{content:'THEMITEUS PREP / IGCSE ECONOMICS';font-family:Arial,sans-serif}@bottom-left{content:'THEMITEUS PREP · КОНСПЕКТ';font-family:Arial,sans-serif}@bottom-right{font-family:Arial,sans-serif}}@page :first{@top-left{content:none}@bottom-left{content:none}@bottom-right{content:none}} </style></head><body><section class="cover"><div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div><div class="cover-rule"></div><p class="cover-kicker">IGCSE Economics · ${chapter}</p><h1>${esc(title)}</h1><p class="cover-subtitle">Конспект для повторения · 2027–2029</p><div class="cover-number">${complete ? '0455' : String(allTopics[0].number).padStart(2,'0')}</div><div class="cover-bottom"><span>Понимайте материал. Готовьтесь к экзамену.</span><span>themiteus.study</span></div></section><main>${toc}${sections}</main></body></html>`;
}
function html(topic, note) {
  if (!note || note.slug !== topic.slug) throw Error(`Topic and note mismatch: ${topic.slug}`);
  const title = esc(topic.title), chapter = topic.chapter ? `Chapter ${esc(topic.chapter)}` : `Topic ${String(topic.number).padStart(2, '0')}`;
  const article = renderArticle(note);
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${title} | IGCSE Economics | Themiteus Prep</title><meta name="author" content="Themiteus Prep"><meta name="description" content="IGCSE Economics revision notes: ${title}"><style>@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}:root{--brand:#3455e8}${css}</style></head><body><section class="cover"><div class="cover-brand"><img src="data:image/png;base64,${logo}" alt="Themiteus Prep"></div><div class="cover-rule"></div><p class="cover-kicker">IGCSE Economics · ${chapter}</p><h1>${title}</h1><p class="cover-subtitle">Revision notes</p><div class="cover-number">${String(topic.number).padStart(2,'0')}</div><div class="cover-bottom"><span>Understand the concepts. Master the exam.</span><span>themiteus.study</span></div></section><main><header class="article-header"><p class="eyebrow">Economics / ${chapter}</p><h1>${title}</h1></header>${article}<div class="closing"><strong>Topic complete.</strong><span>Continue your revision with Themiteus Prep · themiteus.study</span></div></main></body></html>`;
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
  function printDocument(markup, pdfFile) {
    const htmlFile = path.join(temp, 'note.html');
    fs.writeFileSync(htmlFile, markup);
    fs.mkdirSync(path.dirname(pdfFile), {recursive:true});
    const result = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-pdf-header-footer', '--user-data-dir=' + path.join(temp, 'profile'), '--print-to-pdf=' + pdfFile, pathToFileURL(htmlFile).href], {encoding:'utf8', timeout:120000, windowsHide:true});
    if (result.error || result.status !== 0 || !fs.existsSync(pdfFile) || fs.statSync(pdfFile).size < 5000) throw Error('PDF generation failed for ' + pdfFile + ': ' + (result.error || result.stderr));
  }
  for (let i=0; i<topics.length; i++) {
    const pdfFile = path.join(output, topics[i].slug + '.pdf');
    printDocument(russian ? russianHtml([topics[i]], [notes[i]]) : html(topics[i], notes[i]), pdfFile);
    console.log((i+1) + '/' + topics.length + ' ' + topics[i].title + ' (' + fs.statSync(pdfFile).size + ' bytes)');
  }
  if (russian) printDocument(russianHtml(topics, notes), combined);
  fs.writeFileSync(manifestPath,JSON.stringify({sourceHash:digest(),count:topics.length},null,2)+'\n');
  check();
}
main().catch(e=>{console.error(e);process.exitCode=1;});
