import { subjects } from "./subjects";

export type ResourceType = "revision-notes" | "past-papers";
export type ExamSubject = { name: string; slug: string; resourceLabel: string };
export type ExamGroup = { name: string; slug: "dim" | "igcse" | "sat"; subjects: readonly ExamSubject[]; additionalLinks?: readonly { label: string; href: string }[] };

export const examGroups: readonly ExamGroup[] = [
  { name: "DIM", slug: "dim", subjects: [
    { name: "French", slug: "french", resourceLabel: "DIM French" },
    { name: "Azerbaijan Language", slug: "azerbaijan-language", resourceLabel: "Azerbaijan Language" },
    { name: "Math", slug: "math", resourceLabel: "DIM Math" },
  ] },
  { name: "IGCSE", slug: "igcse", subjects: ["maths", "physics", "economics"].map((slug) => {
    const subject = subjects.find((item) => item.slug === slug)!;
    return { ...subject, resourceLabel: subject.name };
  }), additionalLinks: [
    { label: "Explore all revision notes", href: "/revision-notes" },
    { label: "Explore all past papers", href: "/past-papers" },
  ] },
  { name: "SAT", slug: "sat", subjects: [
    { name: "Reading & Writing", slug: "reading-writing", resourceLabel: "SAT R&W" },
    { name: "Mathematics", slug: "math", resourceLabel: "SAT Math" },
  ] },
];

export function resourceHref(type: ResourceType, group: ExamGroup, subject: ExamSubject) {
  const qualification = group.slug === "igcse" ? "" : `${group.slug}/`;
  return `/${type}/${qualification}${subject.slug}`;
}

export function qualificationSubjects(qualification: "dim" | "sat") {
  return examGroups.find((group) => group.slug === qualification)!.subjects;
}
