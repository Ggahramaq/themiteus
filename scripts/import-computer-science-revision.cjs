/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'app/revision-notes/computer-science');
const source = fs.readFileSync(path.join(directory, 'new-source.md'), 'utf8').replace(/\r\n/g, '\n');
const slugs = ['data-representation', 'data-transmission', 'hardware', 'software', 'the-internet-and-its-uses', 'automated-and-emerging-technologies', 'algorithm-design-and-problem-solving', 'programming', 'databases', 'boolean-logic'];
const headings = [...source.matchAll(/^# Topic (\d+)\. (.+)$/gm)];
if (headings.length !== slugs.length) throw Error(`Expected ${slugs.length} topics; found ${headings.length}`);
const topics = [], notes = [];
for (let i = 0; i < headings.length; i++) {
  const heading = headings[i], number = Number(heading[1]);
  if (number !== i + 1) throw Error(`Unexpected topic ${number}`);
  let content = source.slice(heading.index + heading[0].length, headings[i + 1]?.index ?? source.length).trim();
  if (i === 0) {
    const overviewStart = source.indexOf('## Exam technique');
    if (overviewStart < 0) throw Error('Exam technique overview not found');
    content = `${source.slice(overviewStart, heading.index).trim()}\n\n${content}`;
  }
  for (const image of content.matchAll(/!\[[^\n]*\]\(cs_diagrams\/([^/)]+)\)/g)) {
    if (!fs.existsSync(path.join(root, 'public/cs_diagrams', image[1]))) throw Error(`Missing diagram: ${image[1]}`);
  }
  topics.push({ number, chapter: String(number), title: heading[2].trim(), slug: slugs[i] });
  notes.push({ slug: slugs[i], content });
}
for (const [file, data] of [['topics.json', topics], ['notes.json', notes]]) fs.writeFileSync(path.join(directory, file), JSON.stringify(data, null, 2) + '\n');
console.log(`Imported ${topics.length} topics from the Computer Science notes.`);
