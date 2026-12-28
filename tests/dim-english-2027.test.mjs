import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const subjects = [
  ['french', 'Chapitre', 13, 'dim-french-new-eng-diagrams'],
  ['azerbaijan-language', 'Mövzu', 13, 'dim-aze-new-eng-diagrams'],
  ['math', 'Topic', 16, 'dim-math-new-eng-diagrams'],
];
for (const [subject, label, count, diagrams] of subjects) {
  test(`${subject} English topics, diagrams and PDFs are complete`, () => {
    const notes = JSON.parse(readFileSync(`app/revision-notes/dim/${subject}/notes.en-2027.json`, 'utf8'));
    assert.equal(notes.length, count);
    const pdfDir = `public/dim-${subject}-en-2027-pdfs`;
    for (const [index, note] of notes.entries()) {
      assert.equal(note.number, index + 1);
      assert.ok(note.title && note.content);
      assert.ok(!note.content.includes(`# ${label} ${index + 2}. `));
      for (const match of note.content.matchAll(/!\[[^\]]*\]\(diagrams\/([^\)]+)\)/g)) assert.ok(existsSync(join('public', diagrams, match[1])), match[1]);
      const pdf = readFileSync(join(pdfDir, `${note.slug}.pdf`));
      assert.equal(pdf.subarray(0, 5).toString(), '%PDF-');
      assert.ok(pdf.subarray(-1024).includes(Buffer.from('%%EOF')));
    }
    const full = readFileSync(join(pdfDir, 'full-subject.pdf'));
    assert.equal(full.subarray(0, 5).toString(), '%PDF-');
  });
}
