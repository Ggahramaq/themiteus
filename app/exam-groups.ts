import { subjects } from "./subjects";
import { isPaperSubject } from "./past-papers/paper-data";
import { isSyllabusSubject } from "./past-papers/syllabus-config";

export type ResourceType = "revision-notes" | "past-papers";
export type ExamSubject = { name: string; slug: string; resourceLabel: string; revisionNotesAvailable?: boolean; pastPapersAvailable?: boolean };
export type Qualification = "dim" | "dim-year-11" | "sat";
export type ExamGroup = { name: string; slug: Qualification | "igcse"; subjects: readonly ExamSubject[]; additionalLinks?: readonly { label: string; href: string }[] };

const dimSubjects: readonly ExamSubject[] = [
  { name: "French", slug: "french", resourceLabel: "DIM French", revisionNotesAvailable: true },
  { name: "Azerbaijani Language", slug: "azerbaijan-language", resourceLabel: "Azerbaijani Language", revisionNotesAvailable: true },
  { name: "Math", slug: "math", resourceLabel: "DIM Math", revisionNotesAvailable: true },
];

export const examGroups: readonly ExamGroup[] = [
  { name: "DIM Year 9 Graduation Subjects", slug: "dim", subjects: dimSubjects },
  { name: "DIM Year 11 Graduation Subjects", slug: "dim-year-11", subjects: dimSubjects.map(({ name, slug, resourceLabel }) => ({ name, slug, resourceLabel })) },
  { name: "IGCSE", slug: "igcse", subjects: subjects.map((subject) => ({
    ...subject,
    resourceLabel: subject.name,
    revisionNotesAvailable: subject.slug === "physics" || subject.slug === "economics" || subject.slug === "computer-science" || subject.slug === "biology",
    pastPapersAvailable: isPaperSubject(subject.slug) || isSyllabusSubject(subject.slug),
  })), additionalLinks: [
    { label: "Explore all revision notes", href: "/revision-notes" },
    { label: "Explore all past papers", href: "/past-papers" },
  ] },
  { name: "SAT", slug: "sat", subjects: [
    { name: "Reading & Writing", slug: "reading-writing", resourceLabel: "SAT R&W" },
    { name: "Mathematics", slug: "math", resourceLabel: "SAT Math" },
  ] },
];

export function resourceHref(type: ResourceType, group: ExamGroup, subject: ExamSubject) {
  if (type === "past-papers" && group.slug === "igcse" && isSyllabusSubject(subject.slug)) return `/past-papers/igcse/${subject.slug}`;
  const qualification = group.slug === "igcse" ? "" : `${group.slug}/`;
  return `/${type}/${qualification}${subject.slug}`;
}

export function qualificationSubjects(qualification: Qualification) {
  return examGroups.find((group) => group.slug === qualification)!.subjects;
}
