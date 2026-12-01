import indexed from "./papers.json";

export type PaperSession = "march" | "june" | "november" | "specimen";
export type DocumentType = "qp" | "ms" | "er" | "gt" | "specimen" | "ci" | "insert" | "other";
export type Paper = {
  subject: string;
  code: string;
  year: number;
  session: PaperSession;
  paper: number | null;
  variant: number | null;
  type: DocumentType;
  filename: string;
  url: string;
};

export const paperSubjects = {
  biology: { name: "Biology", sources: [
    { code: "0610", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-biology-0610" },
    { code: "0970", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-biology-0970" },
  ] },
  economics: { name: "Economics", sources: [
    { code: "0455", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-economics-0455" },
    { code: "0987", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-economics-0987" },
  ] },
  "computer-science": { name: "Computer Science", sources: [
    { code: "0478", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-computer-science-0478" },
    { code: "0984", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-computer-science-0984" },
  ] },
  physics: { name: "Physics", sources: [
    { code: "0625", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-physics-0625" },
    { code: "0972", url: "https://pastpapers.papacambridge.com/papers/caie/igcse-physics-0972" },
  ] },
} as const;
export type PaperSubject = keyof typeof paperSubjects;
export function isPaperSubject(slug: string): slug is PaperSubject {
  return Object.prototype.hasOwnProperty.call(paperSubjects, slug);
}
export const papers: Paper[] = indexed as Paper[];
