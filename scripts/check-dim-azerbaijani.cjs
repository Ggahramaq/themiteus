/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { lexer } = require('./vendor/marked/marked.cjs');
const { render } = require('./build-dim-azerbaijani-notes.cjs');
const base = path.join(__dirname, '../app/revision-notes/dim/azerbaijan-language');
const notes = require(path.join(base, 'notes.json'));
const translations = require(path.join(base, 'notes-az.json'));
const slugs = ['fonetika', 'orfoepiya', 'leksika', 'morfologiya-isim'];
const text = (dir, slug) => fs.readFileSync(path.join(base, dir, `${slug}.md`), 'utf8');
const anchors = source => [...source.matchAll(/<a id="([A-Za-z0-9_-]+)"><\/a>/g)].map(m => m[1]);
const brackets = source => (source.match(/\[[^\]\n]*\](?!\()/g) || []).sort();
const tables = source => lexer(source).filter(item => item.type === 'table').map(table => [table.header.length, table.rows.length]);
for (const slug of slugs) {
  const source = text('source', slug), html = notes[slug];
  assert.equal(html, render(source), `${slug}: stale generated HTML`);
  for (const target of [...source.matchAll(/\]\(#([^)]+)\)/g)].map(m => m[1])) assert.match(html, new RegExp(`id="${target}"`), `${slug}: missing ${target}`);
  assert.equal((html.match(/<table>/g) || []).length, tables(source).length, `${slug}: table count`);
  if (translations[slug]) {
    const translated = text('source-az', slug);
    assert.equal(translations[slug], render(translated), `${slug}: stale translated HTML`);
    assert.deepEqual(anchors(translated), anchors(source), `${slug}: anchors changed`);
    assert.deepEqual(brackets(translated), brackets(source), `${slug}: pronunciation notation changed`);
    assert.deepEqual(tables(translated), tables(source), `${slug}: table structure changed`);
    assert.equal(lexer(translated).filter(t => t.type === 'heading').length, lexer(source).filter(t => t.type === 'heading').length, `${slug}: heading count changed`);
  }
}
const sample = render('<a id="section"></a>\n\n[Go](#section) [k\'] [x\'] [sa:t]\n\n| A | B |\n| - | - |\n| **one** | *two* |\n\n<script>alert(1)</script>\n\n[unsafe](javascript:alert(1))');
assert.match(sample, /id="section"/);
assert.match(sample, /href="#section"/);
assert.match(sample, /\[k&#39;\].*\[x&#39;\].*\[sa:t\]/);
assert.match(sample, /<table>/);
assert.match(sample, /<strong>one<\/strong>/);
assert.match(sample, /<em>two<\/em>/);
assert.doesNotMatch(sample, /<script>|href="javascript:/i);
console.log(`DIM notes: ${slugs.length} source documents and ${Object.keys(translations).length} translations checked.`);
