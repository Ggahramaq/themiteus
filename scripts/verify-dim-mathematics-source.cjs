/* eslint-disable @typescript-eslint/no-require-imports */
// Compare source image bytes and MathML counts with the imported chapter data.
const fs = require('node:fs');
const crypto = require('node:crypto');
const notes = require('../app/revision-notes/dim/math/notes.json');
const images = require('../app/revision-notes/dim/math/image-inventory.json');
const html = fs.readFileSync(process.argv[2], 'utf8');
const main = html.match(/<main>([\s\S]*?)<\/main>/i)?.[1];
if (!main) throw Error('Source main element missing.');
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const originalImages = [...main.matchAll(/<img\s+src="data:image\/(?:png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=\s]+)"/gi)].map(m => hash(Buffer.from(m[1].replace(/\s/g,''), 'base64')));
const originalExpressions = main.match(/<math\b[\s\S]*?<\/math>/g) || [];
const importedExpressions = Object.values(notes).flatMap(note => note.html.match(/<math\b[\s\S]*?<\/math>/g) || []);
if (originalExpressions.length !== importedExpressions.length || originalExpressions.some((value,index) => value !== importedExpressions[index]) || originalImages.length !== images.length || originalImages.some((value,index) => value !== images[index].sha256)) throw Error('Source expressions or image ordering differ.');
for (const image of images) if (hash(fs.readFileSync(`public/${image.asset}`)) !== image.sha256) throw Error(`Image differs: ${image.asset}`);
console.log(`${Object.keys(notes).length} chapters, ${originalExpressions.length} exact MathML expressions, ${images.length} original image byte hashes and image order verified.`);
