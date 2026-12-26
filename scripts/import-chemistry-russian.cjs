/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs"), path = require("node:path"), assert = require("node:assert/strict");
const dir = path.resolve(__dirname, "../app/revision-notes/chemistry");
const source = fs.readFileSync(path.join(dir, "source.ru.md"), "utf8").replace(/\r\n/g, "\n");
const english = require(path.join(dir, "topics.json"));
const headings = [...source.matchAll(/^# Тема (\d+)\. (.+)$/gm)];
assert.equal(headings.length, english.length);
const topics = [], notes = [];
for (let i = 0; i < headings.length; i++) {
  assert.equal(Number(headings[i][1]), i + 1);
  let content = source.slice(headings[i].index + headings[i][0].length, headings[i + 1]?.index ?? source.length).trim();
  if (!i) content = source.slice(source.indexOf("\n\n") + 2, source.indexOf("## Содержание")).trim() + "\n\n" + source.slice(source.indexOf("## Техника экзамена"), headings[i].index).trim() + "\n\n" + content;
  for (const [, image] of content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g)) assert.ok(fs.existsSync(path.resolve(dir, "../../../public/chemistry-new-diagrams", image)), image);
  topics.push({ ...english[i], title: headings[i][2].trim() });
  notes.push({ slug: english[i].slug, content });
}
for (const [name, data] of [["topics.ru.json", topics], ["notes.ru.json", notes]]) fs.writeFileSync(path.join(dir, name), JSON.stringify(data, null, 2) + "\n");
console.log("Imported", topics.length, "Russian Chemistry chapters.");
