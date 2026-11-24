/* eslint-disable @typescript-eslint/no-require-imports */
/* Extract the supplied transcription into an editorial staging manifest.
   Line numbers refer to the attached Biology Markdown, one-based and inclusive. */
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(process.argv[2], 'utf8').split(/\r?\n/);
const entries = [
  [1, 'Characteristics and Classification of Living Organisms', [[5,119]]],
  [2, 'Cells and Organisation', [[120,154]]],
  [3, 'Movement into and out of Cells', [[155,190]]],
  [4, 'Biological Molecules', [[191,226]]],
  [5, 'Enzymes', [[227,263]]],
  [6, 'Plant Nutrition and Photosynthesis', [[264,307]]],
  [7, 'Human Nutrition', [[308,410]]],
  [8, 'Transport in Plants', [[411,451]]],
  [9, 'Transport in Humans', [[452,514]]],
  [10, 'Disease and Immunity', [[515,548]]],
  [11, 'Respiration and Gas Exchange', [[549,609]]],
  [12, 'Coordination and Response', [[610,694]]],
  [13, 'Excretion and Homeostasis', [[695,748]]],
  [14, 'Reproduction', [[749,781],[808,880],[960,981]]],
  [null, 'Drugs and Antibiotics', [[782,807]]],
  [null, 'Cell Division and Inheritance', [[881,959],[982,988]]],
  [null, 'Protein Synthesis', [[989,999]]],
  [17, 'Variation and Selection', [[1000,1069]]],
];
const slug = title => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const notes = entries.map(([chapter,title,ranges], index) => ({ number:index+1, chapter, title, slug:slug(title), sourceRanges:ranges, content:ranges.map(([a,b]) => source.slice(a-1,b).join('\n')).join('\n\n') }));
const coverage = Array(source.length).fill(0); for (const note of notes) for (const [a,b] of note.sourceRanges) for (let i=a;i<=b;i++) coverage[i-1]++;
if (source.length !== 1069 || coverage.slice(4).some(x => x !== 1)) throw Error(`Unexpected source structure: ${source.length} lines`);
const target = path.join('app','revision-notes','biology'); fs.mkdirSync(target,{recursive:true});
fs.writeFileSync(path.join(target,'source-manifest.json'), JSON.stringify(notes.map(note=>({number:note.number, chapter:note.chapter, title:note.title, slug:note.slug, sourceRanges:note.sourceRanges})),null,2)+'\n');
fs.writeFileSync(path.join(target,'source-notes.json'), JSON.stringify(notes.map(({slug,content})=>({slug,content})),null,2)+'\n');
console.log(`Mapped ${notes.length} topics across ${source.length} source lines.`);
