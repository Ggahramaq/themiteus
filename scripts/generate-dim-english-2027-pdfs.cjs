/* eslint-disable @typescript-eslint/no-require-imports */
/* Generate individual topic PDFs using the same content renderer as the site. */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
const { covers, css: coverCss } = require('./dim-pdf-covers.cjs');
require.extensions['.tsx'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require('../app/revision-notes/biology/notes-content.tsx');
const subjects = [
  ['french', 'French', 'dim-french-new-eng-diagrams', 'DIM-FRENCH-INSTRUCTIONS/THEMITEUS_DIM_French_Grade_9_2027.pdf'],
  ['azerbaijan-language', 'Azerbaijani Language', 'dim-aze-new-eng-diagrams', 'DIM-AZERI-INSTRUCTIONS/THEMITEUS_DIM_Azerbaijani_Language_Grade_9_2027_AZ_EN.pdf'],
  ['math', 'Mathematics', 'dim-math-new-eng-diagrams', 'DIM-MATH-INSTRUCTIONS/THEMITEUS_DIM_Mathematics_Grade_9_2027.pdf'],
];
const chrome = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(f => f && fs.existsSync(f));
if (!chrome) throw Error('Chrome or Chromium is required; set CHROME_PATH.');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dim-english-2027-'));
const css = fs.readFileSync(path.join(root, 'scripts/economics-pdf.css'), 'utf8').replace('IGCSE ECONOMICS', 'DIM YEAR 9') + fs.readFileSync(path.join(root, 'app/revision-notes/physics/physics.css'), 'utf8') + '\nfigure img{max-width:100%;max-height:150mm}figure{break-inside:avoid} table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:5px}';
const esc = s => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for (const [subject, name, diagrams, fullPdf] of subjects) {
  const notes = require(`../app/revision-notes/dim/${subject}/notes.en-2027.json`);
  const output = path.join(root, 'public', `dim-${subject}-en-2027-pdfs`);
  fs.mkdirSync(output, { recursive: true });
  // Full-subject PDFs are maintained separately.
  void fullPdf;
  for (const note of notes) {
    for (const match of note.content.matchAll(/!\[[^\]]*\]\(diagrams\/([^\)]+)\)/g)) if (!fs.existsSync(path.join(root, 'public', diagrams, match[1]))) throw Error(`Missing diagram: ${diagrams}/${match[1]}`);
    const body = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content, diagramDirectory: diagrams })).replace(new RegExp(`/${diagrams}/([a-z0-9_-]+\\.png)`, 'g'), (_, filename) => `data:image/png;base64,${fs.readFileSync(path.join(root, 'public', diagrams, filename)).toString('base64')}`);
    const { front, back } = covers("en", note.title, note.number);
    const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>${css}${coverCss}</style></head><body>${front}<main><header class="article-header"><p class="eyebrow">DIM Year 9 ${esc(name)} - Topic ${note.number}</p><h1>${esc(note.title)}</h1></header>${body}</main>${back}</body></html>`;
    const input = path.join(temp, 'note.html'), outputFile = path.join(output, note.slug + '.pdf');
    fs.writeFileSync(input, html);
    const result = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-pdf-header-footer', '--user-data-dir=' + path.join(temp, 'profile'), '--print-to-pdf=' + outputFile, pathToFileURL(input).href], { encoding: 'utf8', timeout: 120000, windowsHide: true });
    if (result.error || result.status !== 0 || !fs.existsSync(outputFile)) throw Error(`PDF generation failed for ${subject}/${note.slug}: ${result.error || result.stderr}`);
    console.log(`${subject}: ${note.number}/${notes.length}`);
  }
}
