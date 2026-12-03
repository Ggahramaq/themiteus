/* eslint-disable @typescript-eslint/no-require-imports */
// Import the supplied HTML without flattening MathML or recompressing photographs.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
const input = process.argv[2];
const dir = path.join(root, 'app/revision-notes/dim/math');
if (input === '--from-chapters') {
  const notesPath = path.join(dir, 'notes.json');
  const notes = JSON.parse(fs.readFileSync(notesPath, 'utf8'));
  for (const [slug, note] of Object.entries(notes)) note.html = fs.readFileSync(path.join(dir, 'source', `${slug}.md`), 'utf8').replace(/\r\n/g, '\n');
  fs.writeFileSync(notesPath, JSON.stringify(notes, null, 2) + '\n');
  console.log(`Built ${Object.keys(notes).length} Mathematics chapters from their Markdown files.`);
  return;
}
if (!input) throw Error('Pass the path to the supplied mathematics HTML, or use --from-chapters.');
const source = fs.readFileSync(input, 'utf8');
const main = source.match(/<main>([\s\S]*?)<\/main>/i)?.[1];
if (!main || /<script\b|\son\w+\s*=|javascript:/i.test(main)) throw Error('Unexpected or unsafe source HTML.');
const markers = [...main.matchAll(/<p><a id="([^"]+)"><\/a><\/p>\s*<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)];
if (markers.length !== 18) throw Error(`Expected 18 chapters, found ${markers.length}.`);
const notes = {}, inventory = [], hashes = new Map();
for (let i = 0; i < markers.length; i++) {
  const marker = markers[i], slug = marker[1];
  let body = main.slice(marker.index + marker[0].length, markers[i + 1]?.index ?? main.length);
  const headings = [...body.matchAll(/<h3 id="([^"]+)">([\s\S]*?)<\/h3>/g)].map(([,id,label]) => ({ id, label: label.replace(/\s+/g, ' ').trim() }));
  // The final source chapter has formula blocks rather than subheadings.
  if (slug === 'solids' && !headings.length) {
    let block = 0;
    body = body.replace(/<blockquote>/g, () => `<blockquote id="${['cube', 'cuboid'][block++]}">`);
    if (block !== 2) throw Error('Unexpected solids chapter structure.');
    headings.push({ id:'cube', label:'Cube' }, { id:'cuboid', label:'Cuboid' });
  }
  let count = 0;
  body = body.replace(/<img\s+src="data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)"([^>]*?)>/gi, (whole, type, encoded, attrs) => {
    const bytes = Buffer.from(encoded.replace(/\s/g, ''), 'base64');
    const hash = crypto.createHash('sha256').update(bytes).digest('hex');
    const alt = attrs.match(/alt="([^"]*)"/)?.[1] || 'Mathematical diagram';
    const name = alt.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'diagram';
    const ext = type.toLowerCase() === 'jpeg' ? 'jpg' : type.toLowerCase();
    let asset = hashes.get(hash);
    if (!asset) {
      asset = `images/revision-notes/dim/year-9/mathematics/${slug}/${String(++count).padStart(2, '0')}-${name}.${ext}`;
      const dest = path.join(root, 'public', asset); fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, bytes); hashes.set(hash, asset);
    }
    inventory.push({ chapter: slug, alt, asset, sha256: hash, bytes: bytes.length });
    return `<img src="/${asset}"${attrs}>`;
  });
  // Put the two original solid diagrams beside their corresponding formula blocks.
  if (slug === 'solids') {
    const figures = [...body.matchAll(/<figure>[\s\S]*?<\/figure>/g)].map(match => match[0]);
    if (figures.length !== 2) throw Error('Unexpected solids diagram count.');
    body = body.replace(/<figure>[\s\S]*?<\/figure>/g, '');
    let block = 0;
    body = body.replace(/<\/blockquote>/g, () => `</blockquote>\n${figures[block++]}`);
  }
  if (/<img\b[^>]*data:/i.test(body)) throw Error(`Unrecognised embedded image in ${slug}.`);
  // Accessible, horizontally scrollable tables; the original table contents are unchanged.
  body = body.replace(/<table>/g, '<div class="note-table-wrap"><table>').replace(/<\/table>/g, '</table></div>');
  const toc = headings.length ? `<h2>Contents</h2><ul>${headings.map(h => `<li><a href="#${h.id}">${h.label}</a></li>`).join('')}</ul>` : '';
  notes[slug] = { html: toc + body, headings, images: inventory.filter(x => x.chapter === slug).length };
}
const expected = (main.match(/<img\b/gi) || []).length;
if (inventory.length !== expected || expected !== 46) throw Error(`Extracted ${inventory.length} of ${expected} images.`);
fs.mkdirSync(path.join(dir, 'source'), { recursive: true });
for (const [slug, note] of Object.entries(notes)) fs.writeFileSync(path.join(dir, 'source', `${slug}.md`), note.html, 'utf8');
fs.writeFileSync(path.join(dir, 'notes.json'), JSON.stringify(notes, null, 2) + '\n');
fs.writeFileSync(path.join(dir, 'image-inventory.json'), JSON.stringify(inventory, null, 2) + '\n');
console.log(`Imported ${markers.length} chapters, ${inventory.length} image occurrences and ${hashes.size} unique images.`);
