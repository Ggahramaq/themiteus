/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
require.extensions['.tsx'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require(path.join(root, 'app/revision-notes/computer-science/notes-content.tsx'));
const notes = require(path.join(root, 'app/revision-notes/computer-science/notes.json'));
const topics = require(path.join(root, 'app/revision-notes/computer-science/topics.json'));
const source = fs.readFileSync(path.join(root, 'app/revision-notes/computer-science/source-notes.md'), 'utf8');
const sections = [...source.matchAll(/^## (\d+)\. .+$/gm)];
assert.equal(sections.length, 6);
assert.equal(notes.length, topics.length);
assert.deepEqual(notes.map(n => n.slug), topics.map(t => t.slug));
const found = new Set();
for (let i = 0; i < notes.length; i++) {
  const note = notes[i], html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content }));
  if (i < 6) {
    const chapter = source.slice(sections[i].index, sections[i + 1]?.index ?? source.length);
    const headings = [...chapter.matchAll(/^### (.+)$/gm)].map(m => m[1]);
    for (const heading of headings) assert.ok(note.content.includes(`### ${heading}`), `${note.slug}: missing ${heading}`);
    const tableCount = (chapter.match(/^\|[^\n]*\n\|\s*:?-{2,}/gm) || []).length;
    assert.equal((html.match(/<table/g) || []).length, tableCount, `${note.slug}: table count`);
  }
  for (const match of note.content.matchAll(/!\[([^\]]+)\]\((?:\/)?computer-science-diagrams\/([a-z-]+\.png)\)/g)) {
    assert.ok(match[1].trim());
    assert.ok(fs.existsSync(path.join(root, 'public/computer-science-diagrams', match[2])));
    assert.ok(html.includes(`/computer-science-diagrams/${match[2]}`));
    found.add(match[2]);
  }
  if (note.slug === 'data-representation') { assert.ok(html.includes('10100001')); assert.ok(html.includes('cs-calculation')); }
  if (note.slug === 'algorithm-design-and-problem-solving') { assert.ok(html.includes('<pre')); assert.ok(html.includes('OUTPUT')); assert.ok(html.includes('←')); }
}
assert.equal(found.size, 7);
const escaped = renderToStaticMarkup(React.createElement(NotesContent, { content: '### Example\n<script>alert(1)</script>' }));
assert.ok(!escaped.includes('<script>'));
assert.ok(escaped.includes('&lt;script&gt;'));
console.log(`Verified ${notes.length} topic mappings, ${found.size} diagram paths, source headings and tables, sample calculations and pseudocode, and safe text rendering.`);
