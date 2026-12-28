import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { topics as biology } from "./revision-notes/biology/data";
import biologyNotes from "./revision-notes/biology/notes.json";
import { topics as chemistry } from "./revision-notes/chemistry/data";
import chemistryNotes from "./revision-notes/chemistry/notes.json";
import { topics as computerScience } from "./revision-notes/computer-science/data";
import computerScienceNotes from "./revision-notes/computer-science/notes.json";
import { topics as economics } from "./revision-notes/economics/data";
import economicsNotes from "./revision-notes/economics/notes.json";
import { topics as english } from "./revision-notes/english/data";
import englishNotes from "./revision-notes/english/notes.json";
import { topics as french } from "./revision-notes/french/data";
import frenchNotes from "./revision-notes/french/notes.json";
import { topics as maths } from "./revision-notes/maths/data";
import mathsNotes from "./revision-notes/maths/notes.json";
import { topics as physics } from "./revision-notes/physics/data";
import physicsNotes from "./revision-notes/physics/notes.json";
import { topics as dimMaths } from "./revision-notes/dim/math/data";
import dimMathsNotes from "./revision-notes/dim/math/notes.en-2027.json";
import { topics as dimAzerbaijani } from "./revision-notes/dim/azerbaijan-language/data";
import dimAzerbaijaniNotes from "./revision-notes/dim/azerbaijan-language/notes.en-2027.json";
import { topics as dimFrench } from "./revision-notes/dim/french/data";
import dimFrenchNotes from "./revision-notes/dim/french/notes.en-2027.json";

type Topic = { slug: string };
type Note = { slug: string; content: string };
type Collection = { pathway: string; subject: string; topics: readonly Topic[]; notes: readonly Note[] | Record<string, string>; pdfDirectory: string };

// These are the published reader collections, not navigation placeholders or translations.
const collections: Collection[] = [
  { pathway: "IGCSE", subject: "biology", topics: biology, notes: biologyNotes, pdfDirectory: "biology-pdfs" },
  { pathway: "IGCSE", subject: "chemistry", topics: chemistry, notes: chemistryNotes, pdfDirectory: "igcse-chemistry-pdfs" },
  { pathway: "IGCSE", subject: "computer-science", topics: computerScience, notes: computerScienceNotes, pdfDirectory: "computer-science-pdfs" },
  { pathway: "IGCSE", subject: "economics", topics: economics, notes: economicsNotes, pdfDirectory: "economics-pdfs" },
  { pathway: "IGCSE", subject: "english", topics: english, notes: englishNotes, pdfDirectory: "igcse-english-pdfs" },
  { pathway: "IGCSE", subject: "french", topics: french, notes: frenchNotes, pdfDirectory: "igcse-french-pdfs" },
  { pathway: "IGCSE", subject: "maths", topics: maths, notes: mathsNotes, pdfDirectory: "igcse-maths-extended-pdfs" },
  { pathway: "IGCSE", subject: "physics", topics: physics, notes: physicsNotes, pdfDirectory: "physics-pdfs" },
  { pathway: "DIM Year 9", subject: "maths", topics: dimMaths, notes: dimMathsNotes, pdfDirectory: "dim-math-en-2027-pdfs" },
  { pathway: "DIM Year 9", subject: "azerbaijani", topics: dimAzerbaijani, notes: dimAzerbaijaniNotes, pdfDirectory: "dim-azerbaijan-language-en-2027-pdfs" },
  { pathway: "DIM Year 9", subject: "french", topics: dimFrench, notes: dimFrenchNotes, pdfDirectory: "dim-french-en-2027-pdfs" },
];

export type ResourceStatistics = { revisionTopics: number; downloadableNotes: number; subjects: number; pathways: number };

export function getResourceStatistics(): ResourceStatistics {
  const topicKeys = new Set<string>();
  const pdfKeys = new Set<string>();
  const subjectKeys = new Set<string>();
  const pathways = new Set<string>();
  for (const collection of collections) {
    const content = Array.isArray(collection.notes)
      ? new Map(collection.notes.map(note => [note.slug, note.content]))
      : new Map(Object.entries(collection.notes));
    for (const topic of collection.topics) {
      if (!content.get(topic.slug)?.trim()) continue;
      const key = `${collection.pathway}/${collection.subject}/${topic.slug}`;
      topicKeys.add(key);
      subjectKeys.add(`${collection.pathway}/${collection.subject}`);
      pathways.add(collection.pathway);
      const pdf = path.join(process.cwd(), "public", collection.pdfDirectory, `${topic.slug}.pdf`);
      if (existsSync(pdf) && statSync(pdf).size > 0) pdfKeys.add(key);
    }
  }
  return { revisionTopics: topicKeys.size, downloadableNotes: pdfKeys.size, subjects: subjectKeys.size, pathways: pathways.size };
}
