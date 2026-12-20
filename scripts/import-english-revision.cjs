/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const directory = path.join(root, 'app/revision-notes/english');
const source = fs.readFileSync(path.join(directory, 'source.md'), 'utf8').replace(/\r\n/g, '\n');
const paper1 = source.indexOf('## Paper 1: Reading');
const paper2 = source.indexOf('## Paper 2: Directed Writing and Composition');
const firstQuestion = source.indexOf('### Paper 1');
const directed = source.indexOf('### Paper 2 – Q1(a)');
const composition = source.indexOf('### Paper 2 – Section B');
if (!(paper1 >= 0 && paper1 < paper2 && paper2 < firstQuestion && firstQuestion < directed && directed < composition)) throw Error('Unexpected English source structure');
function normaliseTables(text) {
  // The supplied tables contain blank lines between their rows. Collapse those gaps
  // and split the combined final header where the source has a separate word-count cell.
  return text.replace(/(\|[^\n]*\|)\n\s*\n(?=\|)/g, '$1\n')
    .replaceAll('| Question | Task | Marks / word count |\n|---|---|---|', '| Question | Task | Marks | Word count |\n|---|---|---|---|');
}
const topics = [
  { number: 1, chapter: 1, title: 'Paper 1: Reading', slug: 'reading' },
  { number: 2, chapter: 2, title: 'Paper 2: Directed Writing', slug: 'directed-writing' },
  { number: 3, chapter: 3, title: 'Paper 2: Composition', slug: 'composition' },
];
const contents = [
  `${source.slice(paper1, paper2).trim()}\n\n${source.slice(firstQuestion, directed).trim()}`,
  `${source.slice(paper2, firstQuestion).trim()}\n\n${source.slice(directed, composition).trim()}`,
  source.slice(composition).trim(),
];
const noteIntroduction = 'Cambridge IGCSE First Language English 0500 · 2027–2029. Original and adapted exam-style practice; not official examination papers.';
const notes = topics.map((topic, i) => ({ slug: topic.slug, content: `${noteIntroduction}\n\n${normaliseTables(contents[i])}` }));
let imageCount = 0;
for (const note of notes) for (const image of note.content.matchAll(/!\[[^\n]*\]\(diagrams\/([^/)]+)\)/g)) {
  if (!fs.existsSync(path.join(root, 'public/english-diagrams', image[1]))) throw Error(`Missing diagram: ${image[1]}`);
  imageCount++;
}
if (imageCount !== 29) throw Error(`Expected 29 diagrams; found ${imageCount}`);
for (const [file, data] of [['topics.json', topics], ['notes.json', notes]]) fs.writeFileSync(path.join(directory, file), JSON.stringify(data, null, 2) + '\n');
console.log(`Imported ${topics.length} English topics and ${imageCount} diagrams.`);
