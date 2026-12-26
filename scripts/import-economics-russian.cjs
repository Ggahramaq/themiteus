/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const directory = path.resolve(__dirname, "../app/revision-notes/economics");
const source = fs.readFileSync(path.join(directory, "new-source.ru.md"), "utf8").replace(/\r\n/g, "\n");
const englishTopics = require(path.join(directory, "topics.json"));
const headings = [...source.matchAll(/^# Тема (\d+)\. (.+)$/gm)];
assert.equal(headings.length, englishTopics.length, "Russian topic count differs from English");
const overviewStart = source.indexOf("## Использование логических цепочек");
assert.ok(overviewStart >= 0, "Missing Russian introduction");
const prefaceStart = source.indexOf("\n\n") + 2;
const contentsStart = source.indexOf("## Содержание");
assert.ok(prefaceStart > 1 && contentsStart > prefaceStart, "Missing Russian preface");
const topics = [], notes = [];
for (let i = 0; i < headings.length; i++) {
  const heading = headings[i], english = englishTopics[i];
  assert.equal(Number(heading[1]), english.number);
  let content = source.slice(heading.index + heading[0].length, headings[i + 1]?.index ?? source.length).trim();
  if (i === 0) content = source.slice(prefaceStart, contentsStart).trim() + "\n\n" + source.slice(overviewStart, heading.index).trim() + "\n\n" + content;
  for (const [, filename] of content.matchAll(/!\[[^\n]*\]\(econ_diagrams\/([^/)]+)\)/g)) {
    assert.ok(fs.existsSync(path.resolve(directory, "../../../public/economics-new-diagrams", filename)), "Missing diagram: " + filename);
  }
  topics.push({ ...english, title: heading[2].trim() });
  notes.push({ slug: english.slug, content });
}
for (const [file, data] of [["topics.ru.json", topics], ["notes.ru.json", notes]]) {
  fs.writeFileSync(path.join(directory, file), JSON.stringify(data, null, 2) + "\n");
}
console.log("Imported " + notes.length + " Russian Economics topics.");
