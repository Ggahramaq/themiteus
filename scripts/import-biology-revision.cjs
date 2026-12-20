/* eslint-disable @typescript-eslint/no-require-imports */
// Split the supplied syllabus-ordered Markdown into the existing reader's data format.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'app/revision-notes/biology');
const source = fs.readFileSync(path.join(directory, 'new-source.md'), 'utf8').replace(/\r\n/g, '\n');
const slugs = [
  'characteristics-and-classification-of-living-organisms', 'cells-and-organisation',
  'movement-into-and-out-of-cells', 'biological-molecules', 'enzymes',
  'plant-nutrition-and-photosynthesis', 'human-nutrition', 'transport-in-plants',
  'transport-in-humans', 'disease-and-immunity', 'respiration-and-gas-exchange',
  'respiration', 'excretion-and-homeostasis', 'coordination-and-response',
  'drugs-and-antibiotics', 'reproduction', 'cell-division-and-inheritance',
  'variation-and-selection', 'organisms-and-their-environment',
  'human-influences-on-ecosystems', 'biotechnology-and-genetic-modification', 'practical-skills',
];
const headings = [...source.matchAll(/^# Topic (\d+)\. (.+)$/gm)];
if (headings.length !== slugs.length) throw Error(`Expected ${slugs.length} topics; found ${headings.length}`);
const topics = [], notes = [];
for (let i = 0; i < headings.length; i++) {
  const heading = headings[i], number = Number(heading[1]);
  if (number !== i + 1) throw Error(`Unexpected topic ${number}`);
  let content = source.slice(heading.index + heading[0].length, headings[i + 1]?.index ?? source.length).trim();
  if (i === 0) {
    const overviewStart = source.indexOf('## Assessment overview');
    if (overviewStart < 0) throw Error('Assessment overview not found');
    const overview = source.slice(overviewStart, heading.index).trim().replace('(THEMITEUS_Biology_0610_Source_and_Coverage_Log.md)', '(/biology-source-and-coverage-log.md)');
    content = `${overview}\n\n${content}`;
  }
  for (const image of content.matchAll(/!\[[^\]]*\]\(diagrams\/([^/)]+)\)/g)) {
    if (!fs.existsSync(path.join(root, 'public/biology-new-diagrams', image[1]))) throw Error(`Missing diagram: ${image[1]}`);
  }
  topics.push({ number, chapter: number, title: heading[2].trim(), slug: slugs[i] });
  notes.push({ slug: slugs[i], content });
}
for (const [file, data] of [['topics.json', topics], ['notes.json', notes]]) fs.writeFileSync(path.join(directory, file), JSON.stringify(data, null, 2) + '\n');
console.log(`Imported ${topics.length} topics from the supplied Biology notes.`);
