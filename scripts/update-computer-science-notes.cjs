/* eslint-disable @typescript-eslint/no-require-imports */
// Import the supplied revision while retaining the existing seventh chapter.
const fs = require('node:fs');
const sourceFile = process.argv[2];
if (!sourceFile) throw Error('Pass the path to computer-science-notes.md');
const source = fs.readFileSync(sourceFile, 'utf8').replace(/\r\n/g, '\n');
const entries = JSON.parse(fs.readFileSync('app/revision-notes/computer-science/notes.json', 'utf8'));
const headings = [...source.matchAll(/^## (\d+)\. .+$/gm)];
if (headings.length !== 6 || headings.some((m, i) => Number(m[1]) !== i + 1)) throw Error('Unexpected chapter structure');
function relocate(text, name, anchor) {
  const match = text.match(new RegExp(`!\\[[^\\]]+\\]\\(computer-science-diagrams/${name}\\.png\\)`));
  if (!match) throw Error(`Missing ${name} illustration`);
  text = text.replace(match[0], '');
  const lines = text.split('\n'), index = lines.findIndex(line => line.includes(anchor));
  if (index < 0) throw Error(`Missing ${name} placement`);
  lines.splice(index + 1, 0, '', match[0], '');
  return lines.join('\n');
}
for (let i = 0; i < 6; i++) {
  let content = source.slice(headings[i].index + headings[i][0].length, headings[i + 1]?.index ?? source.length).replace(/<a id="chapter-\d+"><\/a>/g, '').trim();
  if (i === 0) {
    const lines = content.split('\n');
    for (let j = 0; j < lines.length; j++) {
      if (lines[j].includes('**ASCII (American Standard Code')) lines[j] = '- **ASCII (American Standard Code for Information Interchange)** defines 128 codes using seven bits. An eight-bit extended character set can provide additional codes, but extensions differ.';
      if (lines[j].includes('**Unicode (Universal character encoding)**')) lines[j] = '- **Unicode** assigns code points to characters. Encodings such as UTF-8, UTF-16 and UTF-32 represent them using different code-unit sizes.';
      if (lines[j].includes('1010011012 = 33310')) lines[j] = lines[j].replace('1010011012 = 33310', '101001101₂ = 333₁₀');
    }
    content = lines.join('\n').replace('### How do computers represent text, images and sound?', '### How do computers represent text, images and sound?\n\n> Editorial correction: standard ASCII uses seven bits, and Unicode is not limited to 16 bits. The binary example has also been labelled with its bases.');
  }
  if (i === 1) {
    content = content.replace('called Pockets.', 'called packets.');
    content = content.replace('### Packets of data', '### Packets of data\n\n> Editorial correction: the source calls these units “Pockets”; the correct term is packets.');
  }
  if (i === 3) {
    content = relocate(content, 'software', '**Bootstrap**');
    content = content.replace(/- [^\n]*\*\*Bootstrap\*\*[^\n]*/, '- **Bootstrap**: startup instructions begin the process of loading the operating system.\n\n> Editorial correction: firmware typically starts the bootloader, which loads the operating system.');
    content = content.replace(/(\| Useful when writing a program\s*\|)\s*(\|)/, '$1 Useful when a program can be run repeatedly without retranslating it $2');
    content = content.replace(/- [^\n]*\*\*Block minimising\*\*[^\n]*/, '- **Block minimising (code folding)** lets the user collapse and expand a region of code without changing the program.\n\n> Editorial correction: folding hides code temporarily; it does not combine or reuse code blocks.');
  }
  if (i === 2) {
    content = content.replace(/- [^\n]*\*\*RAM \(Random Access memory\)\*\*[^\n]*/, '- **RAM (Random Access Memory)** is primary memory that temporarily holds data and programs currently in use. It is separate from the CPU.\n\n> Editorial correction: RAM is primary memory; it is not a component inside the CPU.');
  }
  if (i === 4) {
    content = relocate(content, 'firewall', '**Firewall**');
    content = content.replace('### Pharming (6)', '### Pharming (6)\n\n> Editorial note: pharming can also use compromised DNS information, and HTTPS alone does not establish that a site is genuine.');
  }
  if (i === 5) {
    content = content.replace(/- [^\n]*Sensors only read analogue data[^\n]*/, '- Sensors may provide analogue or digital signals. An analogue signal needs an analogue-to-digital converter before digital processing.\n\n> Editorial correction: sensors are not limited to analogue outputs.');
    content = content.replace(/- [^\n]*\*\*Machine learning\*\*[^\n]*/, '- **Machine learning** is a type of artificial intelligence in which systems learn patterns from data rather than relying only on explicitly programmed rules for every case.\n\n> Editorial correction: people still design and program machine-learning systems.');
  }
  entries[i].content = content;
}
fs.writeFileSync('app/revision-notes/computer-science/notes.json', JSON.stringify(entries, null, 2) + '\n');
console.log('Imported six chapters; retained the existing algorithm-design chapter.');
