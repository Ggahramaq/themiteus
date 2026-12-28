/* eslint-disable @typescript-eslint/no-require-imports */
/* Import the supplied English editions without touching translated notes. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const subjects = [
  ['french', 'public/DIM-FRENCH-INSTRUCTIONS/THEMITEUS_DIM_French_Grade_9_2027.md', 'Chapitre', 13],
  ['azerbaijan-language', 'public/DIM-AZERI-INSTRUCTIONS/THEMITEUS_DIM_Azerbaijani_Language_Grade_9_2027_AZ_EN.md', 'Mövzu', 13],
  ['math', 'public/DIM-MATH-INSTRUCTIONS/THEMITEUS_DIM_Mathematics_Grade_9_2027.md', 'Topic', 16],
];
for (const [subject, file, label, expected] of subjects) {
  const source = fs.readFileSync(path.join(root, file), 'utf8').replace(/\r\n/g, '\n');
  const heading = new RegExp(`^# ${label} (\\d+)\\. (.+)$`, 'gm');
  const matches = [...source.matchAll(heading)];
  if (matches.length !== expected) throw Error(`${subject}: expected ${expected} topics, found ${matches.length}`);
  const mathTopics = subject === 'math' ? require('../app/revision-notes/dim/math/topics.json') : null;
  const notes = matches.map((match, i) => {
    if (+match[1] !== i + 1) throw Error(`Unexpected topic number in ${subject}`);
    const content = source.slice(match.index + match[0].length, matches[i + 1]?.index ?? source.length).trim();
    const slug = mathTopics ? mathTopics[i].slug : `en-${i + 1}`;
    return { number: i + 1, slug, title: match[2], content };
  });
  const dir = path.join(root, 'app/revision-notes/dim', subject);
  fs.writeFileSync(path.join(dir, 'notes.en-2027.json'), JSON.stringify(notes, null, 2) + '\n');
  console.log(`${subject}: ${notes.length} topics`);
}
