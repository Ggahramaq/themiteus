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
const source = fs.readFileSync(path.join(root, 'app/revision-notes/computer-science/new-source.md'), 'utf8');
const headings = [...source.matchAll(/^# Topic (\d+)\. (.+)$/gm)];
assert.equal(headings.length, 10);
assert.equal(notes.length, topics.length);
assert.deepEqual(notes.map(n => n.slug), topics.map(t => t.slug));
let figures = 0, fences = 0;
for (let i = 0; i < notes.length; i++) {
  const note = notes[i], html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content }));
  const expected = source.slice(headings[i].index + headings[i][0].length, headings[i + 1]?.index ?? source.length).trim();
  assert.ok(note.content.endsWith(expected), `${note.slug}: source content differs`);
  const images = [...note.content.matchAll(/!\[([^\n]+)\]\(cs_diagrams\/([a-z0-9_-]+\.png)\)/g)];
  for (const [, alt, filename] of images) {
    assert.ok(alt.trim());
    assert.ok(fs.existsSync(path.join(root, 'public/cs_diagrams', filename)), `Missing ${filename}`);
    assert.ok(html.includes(`src="/cs_diagrams/${filename}"`), `Missing rendered ${filename}`);
  }
  figures += images.length;
  const codeBlocks = (note.content.match(/^\s*```/gm) || []).length / 2;
  assert.equal((html.match(/<pre class="cs-code"/g) || []).length, codeBlocks, `${note.slug}: code block count`);
  fences += codeBlocks;
  const tableCount = (note.content.match(/^\s*\|[^\n]*\n\s*\|\s*:?-{2,}/gm) || []).length;
  assert.equal((html.match(/<table/g) || []).length, tableCount, `${note.slug}: table count`);
  assert.ok(fs.existsSync(path.join(root, 'public/computer-science-pdfs', note.slug + '.pdf')), `Missing PDF: ${note.slug}`);
}
assert.equal(figures, 63);
assert.equal(fences, 23);
const code = renderToStaticMarkup(React.createElement(NotesContent, { content: '## Example\n\n12. **Example**\n\n    ```text\n    IF x = 1 THEN\n        OUTPUT x\n    ENDIF\n    ```' }));
assert.ok(code.includes('<ol start="12">'));
assert.ok(code.includes('IF x = 1 THEN\n    OUTPUT x\nENDIF'));
const escaped = renderToStaticMarkup(React.createElement(NotesContent, { content: '## Example\n<script>alert(1)</script>' }));
assert.ok(!escaped.includes('<script>') && escaped.includes('&lt;script&gt;'));
console.log(`Verified ${notes.length} topics, ${figures} diagrams, ${fences} pseudocode blocks, tables, numbering and PDFs.`);
