/* eslint-disable @typescript-eslint/no-require-imports */
// Publish the supplied transcription, keeping the first six reviewed notes intact.
const fs = require('node:fs');
const dir = 'app/revision-notes/biology';
const manifest = require('../app/revision-notes/biology/source-manifest.json');
const source = require('../app/revision-notes/biology/source-notes.json');
const existing = require('../app/revision-notes/biology/notes.json').slice(0, 6);
const changes = {
  'human-nutrition': [
    ['Humans need six types of the nutrient in their diet:', 'A balanced diet includes the following food components:'],
    ['**Pepsin:** S: Protein $\\rightarrow$ P: amino acid.', '**Pepsin:** S: Protein $\\rightarrow$ P: smaller peptides.'],
    ['**Trypsin:** S: Protein $\\rightarrow$ P: amino acid.', '**Trypsin:** S: Protein $\\rightarrow$ P: smaller peptides, which are further digested to amino acids.'],
    ['covered with villi (microvilli). Villi increase surface area for more absorption.', 'covered with villi. The cells on villi also have microvilli; both increase the surface area for absorption.'],
    ['**Lacteal** – absorbs fatty acid and glycerol only.', '**Lacteal** – absorbs products of fat digestion via the lymphatic system.'],
  ],
  'transport-in-humans': [
    ['transport oxygen *(ошибка в тетради: фагоциты не переносят кислород, ниже указана их реальная функция)* $\\rightarrow$ phagocytosis (kills pathogens)', 'engulfs and digests pathogens by phagocytosis'],
  ],
  'disease-and-immunity': [
    ['babies (placenta, breast milk), antibiotics *(примечание: антибиотики не относятся к пассивному иммунитету, это лекарства против бактерий; правильный пример — антитела в сыворотке/инъекции)*', 'antibodies transferred via the placenta or breast milk, or given by injection'],
  ],
  'respiration-and-gas-exchange': [
    ['$glucose\\rightarrow C{O}_{2}+water$ *(в тетради опечатка: у дрожжей образуется спирт/этанол — alcohol/ethanol, а не вода)* (yeast)', '$glucose\\rightarrow ethanol+C{O}_{2}$ (yeast)'],
    ['$glucose\\rightarrow lacticacid$', '$glucose\\rightarrow \\text{lactic acid}$'],
    ['| **Internal intercostal muscles** | Relax | Contract |', '| **Internal intercostal muscles** | Relax | Remain relaxed in quiet breathing; contract during forced exhalation |'],
  ],
  'coordination-and-response': [
    ['a neurone that transmits electrical impulses from brain *(внутри спинного/головного мозга — от чувствительного нейрона к двигательному)*', 'a neurone that connects neurones within the central nervous system'],
    ['Cones detect different wavelengths of light and allow colour vision. Found in fovea.', 'Cones detect different wavelengths of light and allow colour vision. They are concentrated in the fovea.'],
  ],
  'excretion-and-homeostasis': [
    ['(leads to ureter)', '(urine passes from the collecting ducts through the renal pelvis to the ureter)'],
    ['**Urea:** Not reabsorbed', '**Urea:** Some is reabsorbed; the remainder is excreted in urine.'],
    ['$36.{6}^{\\circ }C$ – standard body temperature.', 'Normal body temperature is approximately $37^{\\circ}C$ and varies between people and over time.'],
  ],
  'reproduction': [
    ['**Gamete:** sperm cell (23, haploid) \\+ egg cell (23, haploid)', '**Human gametes:** sperm cell (23 chromosomes, haploid) + egg cell (23 chromosomes, haploid)'],
    ['If there is sperm cell then fertilisation happens.', 'If a sperm cell reaches and fuses with the egg cell, fertilisation can occur.'],
    ['**Um. vein** $\\rightarrow$ mother to baby', '**Umbilical vein** $\\rightarrow$ carries blood from the placenta to the fetus'],
    ['**Um. artery** $\\rightarrow$ baby to mother', '**Umbilical arteries** $\\rightarrow$ carry blood from the fetus to the placenta'],
    ['$C{O}_{2}$, Oxygen, Blood *(nutrients)*, Urea.', 'Oxygen and nutrients pass towards the fetus; carbon dioxide and urea pass towards the mother. Maternal and fetal blood normally do not mix directly.'],
    ['**Cross-pollination** $\\rightarrow$ insect pollinated, wind pollinated.', '**Cross-pollination** $\\rightarrow$ pollen is transferred between flowers on different plants of the same species; insects or wind can carry pollen.'],
    ['**Self-pollination** $\\rightarrow$ within plant.', '**Self-pollination** $\\rightarrow$ pollen is transferred to a stigma on the same plant.'],
  ],
  'drugs-and-antibiotics': [
    ['**Antibiotics** – kill bacteria.', '**Antibiotics** – medicines that kill bacteria or stop their growth.'],
    ['can not kill virus, because they target and destroy the cell walls of organisms (viruses do not have cell walls).', 'do not work against viruses; antibiotics target bacterial structures or processes, which viruses lack.'],
    ['Some bacteria can mutate and gain resistance against this antibiotics.', 'Some bacteria already have resistance because of mutations or acquired genes; antibiotics select for those bacteria.'],
    ['Ensure that the entire course of antibiotics.', 'Take antibiotics as prescribed by a qualified healthcare professional.'],
  ],
  'cell-division-and-inheritance': [
    ['**Gene** $\\rightarrow$ determines single characteristic.', '**Gene** $\\rightarrow$ a length of DNA that codes for a functional product and can influence characteristics.'],
    ['  * *Ex:* gene 1 $\\rightarrow$ eye colour; gene 2 $\\rightarrow$ skin colour.', '  * Many characteristics, including human eye and skin colour, are influenced by multiple genes.'],
    ['* *Примеры с цветками:*', '* **Incomplete dominance example:** red and white flower alleles can produce an intermediate pink phenotype. This differs from codominance, illustrated by the AB blood group below.'],
  ],
  'variation-and-selection': [
    ['Thick waxy cuticle of plant in desert makes them waterproof.', 'A thick waxy cuticle reduces water loss from the plant.'],
    ['Natural selection is slower than artificial selection and maintains more variation in the population than artificial selection does. The features selected for in natural selection are those that adapt organisms for their environment, whereas in artificial selection the features are those chosen by humans, which may not be adaptive features.', 'Natural selection favours features that help organisms survive and reproduce in their environment. In artificial selection, humans choose the features to breed for; these are not necessarily advantageous in the wild.'],
  ],
};
function clean(raw, slug) {
  for (const [from, to] of changes[slug] || []) {
    if (!raw.includes(from)) throw Error(`Correction not found in ${slug}: ${from}`);
    raw = raw.replace(from, to);
  }
  return raw
    .replace(/^📄.*$/gm, '')
    .replace(/^\*\*Chapter \d+\*\*\s*$/gm, '')
    .replace(/^\*\*(?:\d{2}\/\d{2}\/\d{2}|2026–2027 Academic year).*?\*\*\s*$/gm, '')
    .replace(/^\*L\.O\..*$/gm, '')
    .replace(/^\* \*Homework.*$/gm, '')
    .replace(/^\s*\* \*\.\*\s*$/gm, '')
    .replace(/^\* \*\(Примечание:.*$/gm, '')
    .replace(/^\*\(Примечание:.*$/gm, '')
    .replace(/^\*\*Таблица органов пищеварения \(Structure .*? Function\):\*\*$/gm, '**Digestive organs: structure and function**')
    .replace(/(\* )\*Подписи к [^*]+:\*/g, '$1**Labels from the source diagram:**')
    .replace(/(\* )\*Подписи и этапы работы нефрона \(Nephron\):\*/g, '$1**Nephron structures and processes:**')
    .replace(/(\* )\*Мини-таблица внизу:\*/g, '$1**Reabsorption:**')
    .replace(/(\* )\*Схема кровообращения \(внизу\):\*/g, '$1**Circulation:**')
    .replace(/(\* )\*Схема гамет:\*/g, '$1**Gametes:**')
    .replace(/(\* )\*Схема Mitosis:\*/g, '$1**Mitosis:**')
    .replace(/(\* )\*Схема:\*/g, '$1**Sequence:**')
    .replace(/(\* )\*Рисунки:\*/g, '$1**Neurones:**')
    .replace(/\s*\*\([^)]*[А-Яа-яЁё][^)]*\)\*/g, '')
    .replace(/\s*\([^)]*[А-Яа-яЁё][^)]*\)/g, '')
    .replace(/^\s*\* \*\.\*\s*$/gm, '')
    .replace(/\\([.()+|])/g, '$1')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
const notes = [...existing, ...source.slice(6).map(({slug, content}) => ({slug, content: clean(content, slug)}))];
if (notes.length !== manifest.length || notes.some((note, i) => note.slug !== manifest[i].slug || !note.content)) throw Error('Biology notes do not match the source manifest');
fs.writeFileSync(`${dir}/notes.json`, JSON.stringify(notes, null, 2) + '\n');
fs.writeFileSync(`${dir}/topics.json`, JSON.stringify(manifest.map(({number,chapter,title,slug}) => ({number,chapter,title,slug})), null, 2) + '\n');
console.log(`Published ${notes.length} source-supported Biology topics.`);
