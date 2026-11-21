/* eslint-disable @typescript-eslint/no-require-imports */
/* Prepare the first note without altering the source copy. */
const fs = require('node:fs');
const raw = require('../app/revision-notes/biology/source-notes.json')[0].content;
let content = raw
  .replace(/^\*\*Chapter 1\*\*\s*$/m, '')
  .replace(/^📄.*$/gm, '')
  .replace(/^\*\*Другие царства\*\*$/m, '**Other kingdoms**')
  .replace(/\s*\*\([^)]*[А-Яа-яЁё][^)]*\)\*/g, '')
  .replace('a group of organisms that can reproduce to produce fertile offspring', 'a group of organisms that can reproduce with one another to produce fertile offspring')
  .replace('is a system where the same scientific name is made up of two parts starting with.', 'is a system in which each species has a two-part scientific name: the genus and the specific name.')
  .replace('* *tigris* — species', '* *tigris* — specific name')
  .replace('* have placenta', '* most have a placenta')
  .replace('* 2 pairs of wings', '* often have two pairs of wings')
  .replace('* external ears (pinna) visible', '* many have visible external ears (pinnae)')
  .replace('* have different kinds of teeth', '* many have different kinds of teeth')
  .replace('* soft shelled eggs', '* many lay leathery-shelled eggs')
  .replace('* lay egg in water with no shells', '* many lay shell-less eggs in water')
  .replace('* lay eggs without shells in water', '* many lay shell-less eggs in water')
  .replace('they feed by digesting waste organic material and absorbing it into their cells', 'many feed by digesting organic material outside the organism and absorbing the soluble products')
  .replace(/\\([.()+])/g, '$1')
  .trim();
const sourceNotes = require('../app/revision-notes/biology/source-notes.json');
const manifest = require('../app/revision-notes/biology/source-manifest.json');
function clean(text) {
  return text.replace(/^📄.*$/gm, '').replace(/^\*\*Chapter \d+\*\*\s*$/gm, '')
    .replace(/^\s*\*\s*\*Подписи к схеме бактерии:\*\s*$/gm, '* **Bacterial cell structures:**')
    .replace(/^\s*\*\s*\*Подписи к схеме осмоса:\*.*$/gm, '')
    .replace(/\s*\*\([^)]*[А-Яа-яЁё][^)]*\)\*/g, '')
    .replace(/\\([.()+])/g, '$1').trim();
}
const cell = clean(sourceNotes[1].content)
  .replace('**Plasmids** – circular small molecules of DNA found in prokaryotic cells.', '**Plasmids** – small circular DNA molecules found in some bacterial cells.')
  .replace('**Flagellum** – tail on bacteria cells that helps cell move.', '**Flagellum** – a tail-like structure that helps some bacteria move.')
  .replace('$Magnification=\\frac{Imagesize}{Actualsize}$', '$\\text{Magnification}=\\frac{\\text{Image size}}{\\text{Actual size}}$');
const movement = clean(sourceNotes[2].content)
  .replace('movement of particles from area of higher concentration to area of lower concentration', 'net movement of particles from an area of higher concentration to an area of lower concentration')
  .replace('when water has a more than salt', 'a measure of the tendency of water molecules to move; a dilute solution has a higher water potential than a more concentrated solution')
  .replace('net movement only of water molecules from higher to lower water potential', 'the net movement of water molecules from higher to lower water potential through a partially permeable membrane')
  .replace('the cell membrane tears away from the cell wall', 'the cell membrane pulls away from the cell wall');
const molecules = clean(sourceNotes[3].content)
  .replace('glycerol + fatty acid = fat', 'glycerol + fatty acids → fat');
const enzymes = clean(sourceNotes[4].content)
  .replace('proteins that are involved in all metabolic reactions and is not charged by the reaction', 'proteins that catalyse metabolic reactions and are not changed by the reaction')
  .replace('Active site is complementary to active site of enzyme.', "The substrate is complementary in shape to the enzyme's active site.")
  .replace('Enzyme is free to work for next enzyme', 'Enzyme is free to work on another substrate')
  .replace('In the human body, the optimum temperature is', 'Many human enzymes have an optimum temperature around')
  .replace('Temperature above optimum will cause denaturation.', 'High temperatures can cause denaturation.');
const photosynthesis = clean(sourceNotes[5].content)
  .replace('prevents water from evaporating', 'reduces water loss by evaporation')
  .replace('opens during the day, closes during the night', 'usually open during the day and close at night')
  .replace('Evaporation of water also takes place from here.', 'Water evaporates from internal leaf surfaces and water vapour diffuses out through stomata.');
const notes = [content,cell,movement,molecules,enzymes,photosynthesis].map((body,i)=>({slug:manifest[i].slug,content:body}));
fs.writeFileSync('app/revision-notes/biology/notes.json', JSON.stringify(notes,null,2)+'\n');
fs.writeFileSync('app/revision-notes/biology/topics.json', JSON.stringify(manifest.slice(0,notes.length).map(({number,chapter,title,slug})=>({number,chapter,title,slug})),null,2)+'\n');
