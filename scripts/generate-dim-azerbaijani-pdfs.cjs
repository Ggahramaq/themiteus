/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
const notes = require('../app/revision-notes/dim/azerbaijan-language/notes.json');
const translated = require('../app/revision-notes/dim/azerbaijan-language/notes-az.json');
const topics = [['fonetika', 'Fonetika'], ['orfoepiya', 'Orfoepiya'], ['leksika', 'Leksika'], ['morfologiya-isim', 'Morfologiya - İsim']];
const output = path.join(root, 'public/dim-azerbaijani-pdfs');
const translatedSources = topics.map(([slug]) => slug).filter(slug => fs.existsSync(path.join(root, 'app/revision-notes/dim/azerbaijan-language/source-az', `${slug}.md`)));
if (JSON.stringify([...Object.keys(translated)].sort()) !== JSON.stringify([...translatedSources].sort())) throw Error('Translated DIM notes are out of date. Run npm run pdf:dim-azerbaijani.');
const inputs = ['scripts/build-dim-azerbaijani-notes.cjs', 'scripts/prepare-leksika-translation.cjs', 'scripts/leksika-table-translations.cjs', 'scripts/vendor/marked/marked.cjs', 'scripts/generate-dim-azerbaijani-pdfs.cjs', 'app/revision-notes/dim/azerbaijan-language/notes.json', 'app/revision-notes/dim/azerbaijan-language/notes-az.json', ...topics.map(([slug]) => `app/revision-notes/dim/azerbaijan-language/source/${slug}.md`), ...translatedSources.map(slug => `app/revision-notes/dim/azerbaijan-language/source-az/${slug}.md`), ...['homonyms','relations','traits','idiom-glosses'].map(name => `app/revision-notes/dim/azerbaijan-language/source-az/leksika-${name}.tsv`)];
const hash = () => { const digest = crypto.createHash('sha256'); for (const input of inputs) digest.update(input).update(fs.readFileSync(path.join(root, input), 'utf8').replace(/\r\n/g, '\n')); return digest.digest('hex'); };
const manifestPath = path.join(output, 'manifest.json');
if (process.argv.includes('--check')) {
  let manifest; try { manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8')); } catch { throw Error('DIM Azerbaijani PDFs are missing. Run npm run pdf:dim-azerbaijani.'); }
  if (manifest.sourceHash !== hash() || topics.some(([slug]) => !fs.existsSync(path.join(output, `${slug}.pdf`))) || Object.keys(translated).some(slug => !fs.existsSync(path.join(output, 'az', `${slug}.pdf`)))) throw Error('DIM Azerbaijani PDFs are out of date. Run npm run pdf:dim-azerbaijani.');
  console.log(`DIM Azerbaijani PDFs: ${topics.length} source files and ${Object.keys(translated).length} translations verified.`);
  process.exit(0);
}
const chrome = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(p => p && fs.existsSync(p));
if (!chrome) throw Error('Chrome or Chromium is required; set CHROME_PATH.');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dim-azerbaijani-pdf-'));
fs.mkdirSync(output, { recursive: true });
const css = `@page { size: A4; margin: 18mm 16mm; }
  body { font-family: Arial, sans-serif; font-size: 10pt; line-height: 1.5; color: #222b3c; }
  h1, h2, h3 { color: #17213b; line-height: 1.25; break-after: avoid; }
  h1 { font-size: 21pt; } h2 { margin-top: 22pt; font-size: 16pt; } h3 { font-size: 12pt; }
  p { margin: 8pt 0; } a { color: #3455e8; } li { margin: 3pt 0; }
  blockquote { border-left: 3px solid #3455e8; padding-left: 10pt; margin-left: 0; }
  table { width: 100%; border-collapse: collapse; font-size: 8.5pt; line-height: 1.35; }
  th, td { border: 0.5pt solid #c8ceda; padding: 5pt; text-align: left; vertical-align: top; overflow-wrap: anywhere; }
  th { background: #eef1fc; } thead { display: table-header-group; } tr { break-inside: avoid; }
  .note-table-wrap { margin: 12pt 0; } .brand { color: #3455e8; font-size: 9pt; text-transform: uppercase; letter-spacing: .08em; }
  .note-anchor { display: block; }`;
const versions = topics.flatMap(([slug, title]) => [{ slug, title, lang: 'en', content: notes[slug] }, ...(translated[slug] ? [{ slug, title, lang: 'az', content: translated[slug] }] : [])]);
for (const { slug, title, lang, content } of versions) {
  const file = path.join(temp, `${slug}-${lang}.html`), dir = lang === 'az' ? path.join(output, 'az') : output, pdf = path.join(dir, `${slug}.pdf`);
  fs.mkdirSync(dir, { recursive: true });
  const label = lang === 'az' ? 'DİM 9-cu sinif · Azərbaycan dili' : 'DIM Year 9 · Azerbaijani Language';
  fs.writeFileSync(file, `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${title} | Themiteus Prep</title><style>${css}</style></head><body><p class="brand">Themiteus Prep · ${label}</p>${content}</body></html>`);
  const result = spawnSync(chrome, ['--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage', '--no-first-run', '--no-pdf-header-footer', `--user-data-dir=${path.join(temp, 'profile')}`, `--print-to-pdf=${pdf}`, pathToFileURL(file).href], { encoding: 'utf8', timeout: 120000, windowsHide: true });
  if (result.error || result.status !== 0 || !fs.existsSync(pdf) || fs.statSync(pdf).size < 5000) throw Error(`PDF generation failed for ${slug}: ${result.error || result.stderr}`);
  console.log(`${lang}/${slug}.pdf: ${fs.statSync(pdf).size} bytes`);
}
fs.writeFileSync(manifestPath, JSON.stringify({ sourceHash: hash(), count: topics.length }, null, 2) + '\n');
