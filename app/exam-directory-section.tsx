import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { resourceHref, type ExamGroup, type ResourceType } from "./exam-groups";
import { Translate } from "./i18n/language";

export default function ExamDirectorySection({ group, type, description }: { group: ExamGroup; type: ResourceType; description?: string }) {
  const id = `directory-${type}-${group.slug}`;
  const isAvailable = (subject: ExamGroup["subjects"][number]) => type === "revision-notes" ? subject.revisionNotesAvailable : subject.pastPapersAvailable;
  return <section className="revision-directory-section" aria-labelledby={id}>
    <div className="revision-directory-section-heading">
      <div><h2 id={id}><Translate text={group.name} /></h2>{description && <p><Translate text={description} /></p>}</div>
      {type === "revision-notes" && !group.subjects.some((subject) => subject.revisionNotesAvailable) && <span className="revision-directory-status"><Translate text="Notes in preparation" /></span>}
      {type === "past-papers" && !group.subjects.some(isAvailable) && <span className="revision-directory-status"><Translate text="Past papers in preparation" /></span>}
    </div>
    <ul className={`revision-directory-subjects${group.slug === "sat" ? " revision-directory-subjects-short" : ""}`}>
      {group.subjects.filter((subject) => group.slug !== "igcse" || subject.slug !== "geography").map((subject) => <li key={subject.slug}>
        {isAvailable(subject) ? <Link className="revision-directory-link" href={resourceHref(type, group, subject)}>
          <span><Translate text={subject.name} /></span><ArrowRight size={16} aria-hidden="true" />
        </Link> : <span className="revision-directory-unavailable">
          <Translate text={group.slug === "igcse" && subject.slug === "english" ? "French Language" : subject.name} /><span className="revision-directory-sr-only"><Translate text={type === "revision-notes" ? " - notes not yet available" : " - past papers not yet available"} /></span>
        </span>}
      </li>)}
    </ul>
  </section>;
}
