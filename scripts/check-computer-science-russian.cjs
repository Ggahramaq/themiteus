/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict"), ts = require("typescript"), React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, ".."), dir = path.join(root, "app/revision-notes/computer-science");
require.extensions[".tsx"] = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
const { NotesContent } = require(path.join(dir, "notes-content.ru.tsx"));
const notes = require(path.join(dir, "notes.ru.json")), topics = require(path.join(dir, "topics.ru.json")), original = require(path.join(dir, "topics.json"));
assert.equal(notes.length, 10);
assert.deepEqual(notes.map(n => n.slug), original.map(t => t.slug));
let figures = 0, codeBlocks = 0;
for (const [i, note] of notes.entries()) {
  const html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content }));
  assert.equal(topics[i].slug, note.slug);
  assert.ok(html.includes("Подтема") || html.includes("Экзаменационная практика"), note.slug);
  for (const [, name] of note.content.matchAll(/!\[[^\]]+\]\(cs_diagrams\/([^/)]+)\)/g)) {
    assert.ok(fs.existsSync(path.join(root, "public/cs_diagrams", name)), name);
    assert.ok(html.includes(`src="/cs_diagrams/${name}"`), name);
    figures++;
  }
  codeBlocks += (html.match(/<pre class="cs-code"/g) || []).length;
  assert.ok(fs.existsSync(path.join(root, "public/computer-science-pdfs/ru", note.slug + ".pdf")));
}
assert.ok(codeBlocks > 0);
assert.ok(fs.existsSync(path.join(root, "public/revision-notes-complete/computer-science-ru.pdf")));
console.log(`Verified ${notes.length} Russian chapters, ${figures} diagrams and ${codeBlocks} code blocks.`);
