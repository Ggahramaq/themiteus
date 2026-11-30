/* eslint-disable @typescript-eslint/no-require-imports */
// Build both the reader and PDF content from the same checked-in Markdown.
const fs = require('node:fs');
const path = require('node:path');
const { Marked, Renderer } = require('./vendor/marked/marked.cjs');
const root = path.join(__dirname, '../app/revision-notes/dim/azerbaijan-language');
const slugs = ['fonetika', 'orfoepiya', 'leksika', 'morfologiya-isim'];
const escape = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

class SafeRenderer extends Renderer {
  html({ text }) {
    const anchor = text.trim().match(/^<a\s+id="([A-Za-z0-9_-]+)"\s*><\/a>$/);
    if (anchor) return `<span id="${anchor[1]}" class="note-anchor"></span>\n`;
    const opening = text.trim().match(/^<a\s+id="([A-Za-z0-9_-]+)"\s*>$/);
    if (opening) return `<a id="${opening[1]}" class="note-anchor">`;
    return text.trim() === '</a>' ? '</a>' : escape(text);
  }
  link(token) {
    if (!/^(?:#[A-Za-z0-9_-]+|https?:\/\/[^\s]+|mailto:[^\s]+|\/(?!\/)[^\s]*)$/i.test(token.href)) return this.parser.parseInline(token.tokens);
    return super.link(token);
  }
  image(token) { return escape(token.text || ''); }
  table(token) { return `<div class="note-table-wrap">${super.table(token)}</div>\n`; }
}
const markdown = new Marked();
markdown.setOptions({ gfm: true, renderer: new SafeRenderer() });
function render(source) { return markdown.parse(source); }
if (require.main === module) {
  const output = Object.fromEntries(slugs.map(slug => [slug, render(fs.readFileSync(path.join(root, 'source', `${slug}.md`), 'utf8'))]));
  fs.writeFileSync(path.join(root, 'notes.json'), JSON.stringify(output, null, 2) + '\n');
  const translated = Object.fromEntries(slugs.filter(slug => fs.existsSync(path.join(root, 'source-az', `${slug}.md`))).map(slug => [slug, render(fs.readFileSync(path.join(root, 'source-az', `${slug}.md`), 'utf8'))]));
  fs.writeFileSync(path.join(root, 'notes-az.json'), JSON.stringify(translated, null, 2) + '\n');
  console.log(`Rendered ${slugs.length} source documents and ${Object.keys(translated).length} Azerbaijani translations with GitHub Flavored Markdown.`);
}
module.exports = { render };
