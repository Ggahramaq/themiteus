/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'app/revision-notes/dim/math');
const source = fs.readFileSync(path.join(directory, 'new-source.md'), 'utf8').replace(/\r\n/g, '\n');
const slugs = ['real-numbers', 'ratio-and-percentages', 'rational-expressions', 'roots-irrational-expressions-and-indices', 'measurement-statistics-sets-and-probability', 'equations-in-one-variable', 'simultaneous-equations', 'inequalities', 'functions', 'geometry-basics', 'circles', 'triangles', 'quadrilaterals', 'areas', 'coordinates-motion-and-similarity', 'solids'];
const headings = [...source.matchAll(/^# Topic (\d+)\. (.+)$/gm)];
if (headings.length !== slugs.length) throw Error(`Expected ${slugs.length} topics; found ${headings.length}`);
const topics = [], notes = [];
for (let i = 0; i < headings.length; i++) {
  const heading = headings[i], number = Number(heading[1]);
  if (number !== i + 1) throw Error(`Unexpected topic ${number}`);
  const content = source.slice(heading.index + heading[0].length, headings[i + 1]?.index ?? source.length).trim();
  for (const image of content.matchAll(/!\[[^\n]*\]\(diagrams\/([^/)]+)\)/g)) {
    if (!fs.existsSync(path.join(root, 'public/dim-math-new-diagrams', image[1]))) throw Error(`Missing diagram: ${image[1]}`);
  }
  topics.push({ number, chapter: String(number), title: heading[2].trim(), slug: slugs[i] });
  notes.push({ slug: slugs[i], content });
}
for (const [file, data] of [['topics.json', topics], ['notes.json', notes]]) fs.writeFileSync(path.join(directory, file), JSON.stringify(data, null, 2) + '\n');
console.log(`Imported ${topics.length} topics from the DIM Mathematics notes.`);
