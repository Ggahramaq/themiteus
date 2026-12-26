/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const root = path.resolve(__dirname, "..");
const directory = path.join(root, "app/revision-notes/economics");
const compile = (module, filename) => module._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
require.extensions[".tsx"] = compile;
require.extensions[".ts"] = compile;
const { NotesContent } = require(path.join(directory, "notes-content.tsx"));
const topics = require(path.join(directory, "topics.ru.json"));
const notes = require(path.join(directory, "notes.ru.json"));
const englishTopics = require(path.join(directory, "topics.json"));
const dictionary = require(path.join(root, "app/i18n/ru.ts")).default;
const legacy = require(path.join(directory, "legacy.json"));
const source = fs.readFileSync(path.join(directory, "new-source.ru.md"), "utf8").replace(/\r\n/g, "\n");
const headings = [...source.matchAll(/^# Тема (\d+)\. (.+)$/gm)];
assert.equal(topics.length, 6);
assert.deepEqual(topics.map(t => t.slug), englishTopics.map(t => t.slug));
assert.deepEqual(notes.map(n => n.slug), topics.map(t => t.slug));
let diagrams = 0, subtopics = 0;
const pages = new Map();
for (let i = 0; i < topics.length; i++) {
  const topic = topics[i], note = notes[i], heading = headings[i];
  assert.equal(topic.title, heading[2]);
  assert.equal(dictionary[englishTopics[i].title], topic.title);
  assert.ok(note.content.endsWith(source.slice(heading.index + heading[0].length, headings[i + 1]?.index ?? source.length).trim()));
  const html = renderToStaticMarkup(React.createElement(NotesContent, { content: note.content }));
  for (const [, filename] of note.content.matchAll(/!\[[^\n]+\]\(econ_diagrams\/([a-z0-9_-]+\.png)\)/g)) {
    assert.ok(fs.existsSync(path.join(root, "public/economics-new-diagrams", filename)));
    assert.ok(html.includes(`src="/economics-new-diagrams/${filename}"`));
    diagrams++;
  }
  for (const [, section] of note.content.matchAll(/^## Подтема\s+([0-9.]+)/gm)) {
    assert.ok(html.includes(`id="subtopic-${section.replace(/\./g, "-")}"`));
    subtopics++;
  }
  const tableCount = (note.content.match(/^\s*\|[^\n]*\n\s*\|\s*:?-{2,}/gm) || []).length;
  assert.equal((html.match(/<table/g) || []).length, tableCount);
  assert.ok(fs.existsSync(path.join(root, "public/economics-pdfs/ru", topic.slug + ".pdf")));
  pages.set(topic.slug, html);
}
assert.equal(diagrams, 33);
assert.equal(subtopics, 36);
for (const target of Object.values(legacy)) assert.ok(pages.get(target.topic)?.includes(`id="subtopic-${target.section}"`));
assert.ok(fs.existsSync(path.join(root, "public/revision-notes-complete/economics-ru.pdf")));
console.log(`Verified ${topics.length} Russian topics, ${subtopics} subtopics, ${diagrams} diagrams, tables, translated labels, legacy anchors and PDF paths.`);
