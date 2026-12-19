import Link from "next/link";
import { ArrowRight, Atom, BookOpen, BookOpenText, Calculator, ChartNoAxesCombined, CodeXml, FlaskConical, Languages, Leaf, Lock, type LucideIcon } from "lucide-react";
import { resourceHref, type ExamGroup, type ResourceType } from "./exam-groups";
import { Translate } from "./i18n/language";

const subjectIcons: Record<string, LucideIcon> = {
  french: Languages, "azerbaijan-language": BookOpenText, math: Calculator,
  maths: Calculator, physics: Atom, chemistry: FlaskConical, biology: Leaf,
  "computer-science": CodeXml, economics: ChartNoAxesCombined,
  english: BookOpen, "reading-writing": BookOpenText,
};

function SubjectCard({ subject, group, type }: { subject: ExamGroup["subjects"][number]; group: ExamGroup; type: ResourceType }) {
  const Icon = subjectIcons[subject.slug] ?? BookOpen;
  const available = type === "revision-notes" ? !!subject.revisionNotesAvailable : !!subject.pastPapersAvailable;
  const content = <>
    <Icon className="subject-card-icon" size={20} strokeWidth={1.8} aria-hidden="true" />
    <span className="subject-card-name"><Translate text={subject.name} /></span>
    <span className="subject-card-footer">
      <span><Translate text={available ? (type === "revision-notes" ? "View notes" : "View past papers") : "Coming soon"} /></span>
      {available ? <ArrowRight className="subject-card-arrow" size={16} aria-hidden="true" /> : <Lock size={15} aria-hidden="true" />}
    </span>
  </>;
  return available
    ? <Link className="subject-card subject-card-available" href={resourceHref(type, group, subject)}>{content}</Link>
    : <div className="subject-card subject-card-unavailable">{content}</div>;
}

export default function ExamDirectorySection({ group, type, description }: { group: ExamGroup; type: ResourceType; description?: string }) {
  const id = `directory-${type}-${group.slug}`;
  const isAvailable = (subject: ExamGroup["subjects"][number]) => type === "revision-notes" ? subject.revisionNotesAvailable : subject.pastPapersAvailable;
  return <section className="revision-directory-section" aria-labelledby={id}>
    <div className="revision-directory-section-heading">
      <div><h2 id={id}><Translate text={group.name} /></h2>{description && <p><Translate text={description} /></p>}</div>
      {type === "revision-notes" && !group.subjects.some((subject) => subject.revisionNotesAvailable) && <span className="revision-directory-status"><Translate text="Notes in preparation" /></span>}
      {type === "past-papers" && !group.subjects.some(isAvailable) && <span className="revision-directory-status"><Translate text="Past papers in preparation" /></span>}
    </div>
    <ul className={`subject-card-grid subject-card-grid-${group.slug}`}>
      {group.subjects.filter((subject) => group.slug !== "igcse" || subject.slug !== "geography").map((subject) => <li key={subject.slug}>
        <SubjectCard subject={subject} group={group} type={type} />
      </li>)}
    </ul>
  </section>;
}
