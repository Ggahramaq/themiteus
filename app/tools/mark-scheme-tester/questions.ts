import economics from "../../revision-notes/economics/topics.json";
import computerScience from "../../revision-notes/computer-science/topics.json";
import physicsIndex from "./physics_0625_question_index_500.json";
import biologyIndex from "./biology_0610_question_index_500.json";

const physicsChapters = ["Motion, forces and energy", "Thermal physics", "Waves", "Electricity and magnetism", "Nuclear physics", "Space physics"].map(title => ({ slug: title, title }));
const biologyChapters = ["Characteristics and classification of living organisms", "Organisation of the organism", "Movement into and out of cells", "Biological molecules", "Enzymes", "Plant nutrition", "Human nutrition", "Transport in plants", "Transport in animals", "Diseases and immunity", "Gas exchange in humans", "Respiration", "Excretion in humans", "Coordination and response", "Drugs", "Reproduction", "Inheritance", "Variation and selection", "Organisms and their environment", "Human influences on ecosystems", "Biotechnology and genetic modification"].map(title => ({ slug: title, title }));

export const subjects = [
  { id: "computer-science", title: "Computer Science", code: "0478", topics: computerScience.filter(topic => topic.slug === "data-representation") },
  { id: "biology", title: "Biology", code: "0610", topics: biologyChapters },
  { id: "physics", title: "Physics", code: "0625", topics: physicsChapters },
  { id: "economics", title: "Economics", code: "0455", topics: economics },
] as const;

export type PracticeQuestion = { id: string; subject: string; syllabusCode: string; chapterId: string; year: number; session: string; paper: string; question: string; marks: number; questionPage: number; markSchemePage: number; questionPaperUrl: string; markSchemeUrl: string; verified: boolean; format?: "multiple-choice"; answer?: string; topic?: string; attribution?: string };
const base = "https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/";
const paper = { subject: "biology", syllabusCode: "0610", year: 2023, session: "May/June", paper: "42", questionPaperUrl: `${base}0610_s23_qp_42.pdf`, markSchemeUrl: `${base}0610_s23_ms_42.pdf`, verified: true as const };
// Checked against the question paper and its matching published mark scheme, 7 December 2026.
export const questions: PracticeQuestion[] = [
  { ...paper, id: "0610-s23-42-1a", chapterId: "Organisation of the organism", question: "1(a)", marks: 2, questionPage: 2, markSchemePage: 5 },
  { ...paper, id: "0610-s23-42-1b", chapterId: "Plant nutrition", question: "1(b)", marks: 6, questionPage: 3, markSchemePage: 5 },
  { ...paper, id: "0610-s23-42-3bi", chapterId: "Organisation of the organism", question: "3(b)(i)", marks: 2, questionPage: 10, markSchemePage: 8 },
  { ...paper, id: "0610-s23-42-5b", chapterId: "Organisation of the organism", question: "5(b)", marks: 1, questionPage: 16, markSchemePage: 10 },
];

const ids = new Set(questions.map(q => q.id));
for (const bank of [{ items: physicsIndex, subject: "physics", code: "0625", chapters: physicsChapters }, { items: biologyIndex, subject: "biology", code: "0610", chapters: biologyChapters }]) {
  for (const item of bank.items) {
    const match = /^(\d{4})_([msw])(\d{2})_(\d{2})_q(\d+)$/.exec(item.id);
    if (!match || match[1] !== bank.code || ids.has(item.id) || !bank.chapters.some(c => c.title === item.chapter) || !/^[ABCD]$/.test(item.markSchemeAnswer) || item.questionNumber !== Number(match[5]) || item.totalMarks !== 1 || typeof item.verified !== "boolean") {
      throw new Error(`Invalid question record: ${item.id}`);
    }
    ids.add(item.id);
    questions.push({ id: item.id, subject: bank.subject, syllabusCode: bank.code, chapterId: item.chapter, year: 2000 + Number(match[3]), session: {m: "February/March", s: "May/June", w: "October/November"}[match[2]]!, paper: match[4], question: String(item.questionNumber), marks: item.totalMarks, questionPage: item.questionPaperPage, markSchemePage: item.markSchemePage, questionPaperUrl: item.questionPaperUrl, markSchemeUrl: item.markSchemeUrl, verified: item.verified, format: "multiple-choice", answer: item.markSchemeAnswer, topic: item.topic, attribution: item.attribution });
  }
}
