/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
require.extensions['.tsx'] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require(path.join(root, 'app/revision-notes/dim/math/notes-content.tsx'));
const notes = require(path.join(root, 'app/revision-notes/dim/math/notes.json'));
const topics = require(path.join(root, 'app/revision-notes/dim/math/topics.json'));
const legacy = require(path.join(root, 'app/revision-notes/dim/math/legacy.json'));
const source = fs.readFileSync(path.join(root, 'app/revision-notes/dim/math/new-source.md'), 'utf8');
const headings = [...source.matchAll(/^# Topic (\d+)\. (.+)$/gm)];
assert.equal(headings.length, 16);
assert.deepEqual(notes.map(note => note.slug), topics.map(topic => topic.slug));
const pages = new Map();
let figures = 0;
for (let i = 0; i < topics.length; i++) {
  const note = notes[i], html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content }));
  assert.equal(note.content, source.slice(headings[i].index + headings[i][0].length, headings[i + 1]?.index ?? source.length).trim());
  const images = [...note.content.matchAll(/!\[([^\n]+)\]\(diagrams\/([a-z0-9_-]+\.png)\)/g)];
  for (const [, , filename] of images) {
    assert.ok(fs.existsSync(path.join(root, 'public/dim-math-new-diagrams', filename)), `Missing ${filename}`);
    assert.ok(html.includes(`src="/dim-math-new-diagrams/${filename}"`), `Not rendered: ${filename}`);
  }
  figures += images.length;
  assert.ok(fs.existsSync(path.join(root, 'public/dim-mathematics-pdfs', note.slug + '.pdf')), `Missing PDF: ${note.slug}`);
  pages.set(note.slug, html);
}
assert.equal(figures, 36);
for (const [oldSlug, target] of Object.entries(legacy)) assert.ok(pages.get(target.topic)?.includes(`id="subtopic-${target.section}"`), `Bad redirect target: ${oldSlug}`);
assert.ok(fs.existsSync(path.join(root, 'public/dim-mathematics-pdfs/full-subject.pdf')));
const numbered = renderToStaticMarkup(React.createElement(NotesContent, { content: '## Subtopic 1.1 Test\n\n12. **Example** - Text' }));
assert.ok(numbered.includes('<ol start="12">'));
console.log(`Verified ${topics.length} topics, ${figures} diagrams, ${Object.keys(legacy).length} legacy targets, numbering and PDFs.`);
