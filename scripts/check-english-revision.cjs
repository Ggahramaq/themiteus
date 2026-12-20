/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
require.extensions['.tsx'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require(path.join(root, 'app/revision-notes/biology/notes-content.tsx'));
const topics = require(path.join(root, 'app/revision-notes/english/topics.json'));
const notes = require(path.join(root, 'app/revision-notes/english/notes.json'));
const source = fs.readFileSync(path.join(root, 'app/revision-notes/english/source.md'), 'utf8');
assert.deepEqual(notes.map(note => note.slug), topics.map(topic => topic.slug));
const expectedHeadings = [...source.matchAll(/^### (.+)$/gm)].map(match => match[1]);
const actualHeadings = notes.flatMap(note => [...note.content.matchAll(/^### (.+)$/gm)].map(match => match[1]));
assert.deepEqual(actualHeadings, expectedHeadings);
let figures = 0, tables = 0;
for (const note of notes) {
  const html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content, diagramDirectory: 'english-diagrams' }));
  const images = [...note.content.matchAll(/!\[([^\]]+)\]\(diagrams\/([a-z0-9_-]+\.png)\)/g)];
  for (const [, alt, filename] of images) {
    assert.ok(alt.trim());
    assert.ok(fs.existsSync(path.join(root, 'public/english-diagrams', filename)), `Missing ${filename}`);
    assert.ok(html.includes(`src="/english-diagrams/${filename}"`), `Not rendered: ${filename}`);
  }
  figures += images.length;
  tables += (html.match(/<table/g) || []).length;
  assert.ok(fs.existsSync(path.join(root, 'public/igcse-english-pdfs', note.slug + '.pdf')), `Missing PDF: ${note.slug}`);
}
assert.equal(expectedHeadings.length, 29);
assert.equal(figures, 29);
assert.equal(tables, 2);
console.log(`Verified ${topics.length} topics, ${expectedHeadings.length} worked sections, ${figures} diagrams, ${tables} tables and PDFs.`);
