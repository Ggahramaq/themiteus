/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const root = path.resolve(__dirname, '..');
const dir = path.join(root, 'public/dim-mathematics-pdfs');
const notes = require('../app/revision-notes/dim/math/notes.json');
const inventory = require('../app/revision-notes/dim/math/image-inventory.json');
const titles = ['Natural numbers, factors, HCF and LCM','Fractions, decimals and work rates','Ratio, proportion, percentages and mixtures','Real numbers and standard form','Algebraic expressions and polynomials','Factorisation and completing the square','Roots, surds and exponents','Equations in one variable','Simultaneous equations','Inequalities and intervals','Sets and probability','Functions and graphs','Basic geometry and angles','Circles','Triangles and right-triangle trigonometry','Quadrilaterals and polygons','Areas of plane shapes','Volume and surface area'];
const slugs = Object.keys(notes);
const manifestFile = path.join(dir, 'manifest.json');
function sourceHash() {
  const hash = crypto.createHash('sha256');
  for (const file of ['app/revision-notes/dim/math/notes.json', 'app/revision-notes/dim/math/image-inventory.json', 'scripts/generate-dim-mathematics-pdfs.cjs', 'public/dim-mathematics-pdfs/full-subject.pdf', ...slugs.map(slug => `app/revision-notes/dim/math/source/${slug}.md`), ...inventory.map(item => `public/${item.asset}`)]) {
    const content = fs.readFileSync(path.join(root, file));
    hash.update(file).update(/\.(?:json|cjs|md)$/.test(file) ? content.toString('utf8').replace(/\r\n/g, '\n') : content);
  }
  return hash.digest('hex');
}
function verify() {
  const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
  if (manifest.sourceHash !== sourceHash() || slugs.length !== 18) throw Error('Mathematics PDFs are out of date.');
  for (const slug of slugs) {
    if (fs.readFileSync(path.join(root, `app/revision-notes/dim/math/source/${slug}.md`), 'utf8').replace(/\r\n/g, '\n') !== notes[slug].html) throw Error(`Rendered chapter is out of date: ${slug}. Run node scripts/build-dim-mathematics-notes.cjs --from-chapters.`);
    const bytes = fs.readFileSync(path.join(dir, `${slug}.pdf`));
    if (bytes.length < 5000 || bytes.subarray(0, 5).toString() !== '%PDF-' || !bytes.subarray(-1024).includes(Buffer.from('%%EOF'))) throw Error(`Invalid PDF: ${slug}`);
    const pdfImages = (bytes.toString('latin1').match(/\/Subtype\s*\/Image\b/g) || []).length;
    if (pdfImages !== notes[slug].images) throw Error(`PDF diagram count differs for ${slug}: ${pdfImages} rather than ${notes[slug].images}.`);
  }
  console.log('18 DIM Mathematics PDFs and source images verified.');
}
if (process.argv.includes('--check')) { verify(); return; }
const chrome = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', '/usr/bin/chromium', '/usr/bin/google-chrome'].find(file => file && fs.existsSync(file));
if (!chrome) throw Error('Chrome or Chromium is required; set CHROME_PATH.');
fs.mkdirSync(dir, { recursive: true });
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'dim-mathematics-pdf-'));
const css = `@page { size:A4; margin:18mm 16mm; @bottom-right { content: counter(page); color:#68748a; font:9pt Arial; } }
* { box-sizing:border-box; } body { font:10pt/1.5 Arial,sans-serif; color:#222b3c; } h1,h2,h3 { color:#17213b; line-height:1.25; break-after:avoid; } h1 { font-size:21pt; } h2 { font-size:16pt; margin-top:22pt; } h3 { font-size:12pt; margin-top:16pt; } p { margin:8pt 0; orphans:3; widows:3; } li { margin:3pt 0; } a { color:#3455e8; } blockquote { border:0.5pt solid #c8ceda; border-left:3pt solid #3455e8; background:#f3f5fc; padding:4pt 10pt; margin:10pt 0; break-inside:avoid; } table { width:100%; border-collapse:collapse; table-layout:fixed; font-size:8.5pt; line-height:1.35; } th,td { border:.5pt solid #c8ceda; padding:5pt; text-align:left; vertical-align:top; overflow-wrap:anywhere; } th { background:#eef1fc; } thead { display:table-header-group; } tr { break-inside:avoid; } figure { margin:12pt 0; padding:7pt; border:.5pt solid #c8ceda; width:fit-content; max-width:100%; break-inside:avoid; } figure img { display:block; max-width:100%; width:auto; max-height:135mm; height:auto; } figcaption { margin-top:5pt; font-size:9pt; color:#58657a; } math[display=block] { display:block; margin:.5em 0; font-size:1.1em; } .brand { color:#3455e8; font-size:9pt; } html { -webkit-print-color-adjust:exact; print-color-adjust:exact; }`;
function printOne(index) {
  return new Promise((resolve, reject) => {
    const slug = slugs[index], out = path.join(dir, `${slug}.pdf`);
    const html = notes[slug].html.replace(/src="\/(images\/[^\"]+)"/g, (_, asset) => `src="${pathToFileURL(path.join(root, 'public', asset)).href}"`);
    const file = path.join(temp, `${slug}.html`);
    fs.writeFileSync(file, `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${titles[index]}</title><style>${css}</style></head><body><p class="brand">Themiteus Prep · DIM Year 9 · Mathematics</p><h1>${titles[index]}</h1>${html}</body></html>`);
    const child = spawn(chrome, ['--headless=new','--disable-gpu','--no-sandbox','--disable-dev-shm-usage','--no-first-run','--no-pdf-header-footer',`--user-data-dir=${path.join(temp, `profile-${index}`)}`,`--print-to-pdf=${out}`,pathToFileURL(file).href], { windowsHide:true, stdio:'ignore' });
    child.on('error', reject);
    child.on('exit', code => code === 0 && fs.existsSync(out) ? resolve() : reject(Error(`PDF generation failed for ${slug}: ${code}`)));
  });
}
(async () => {
  for (let i = 0; i < slugs.length; i += 2) { await Promise.all([printOne(i), ...(i + 1 < slugs.length ? [printOne(i + 1)] : [])]); console.log(`Printed ${Math.min(i + 2, slugs.length)}/${slugs.length}`); }
  fs.writeFileSync(manifestFile, JSON.stringify({ sourceHash:sourceHash(), count:slugs.length }, null, 2) + '\n');
  verify();
})().catch(error => { console.error(error); process.exitCode = 1; });
