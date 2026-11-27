import { Translate } from "../i18n/language";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { examGroups, resourceHref } from "../exam-groups";
import SiteHeader from "../site-header";

const descriptions = {
  dim: "Revision materials to support your DIM exam preparation.",
  igcse: "Explore subject-specific revision notes for your IGCSE studies.",
  sat: "Build your knowledge for the Digital SAT.",
} as const;

export default function Page() {
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <main id="main" className="revision-directory shell">
      <header className="revision-directory-intro">
        <p className="section-label">Themiteus prep</p>
        <h1><Translate text={"Revision Notes"} /></h1>
        <p className="revision-directory-summary"><Translate text={"Everything you need to understand, revise, and master your subjects."} /></p>
      </header>

      <div className="revision-directory-sections">
        {examGroups.map((group) => <section className="revision-directory-section" key={group.slug} aria-labelledby={`directory-${group.slug}`}>
          <div className="revision-directory-section-heading">
            <div>
            <h2 id={`directory-${group.slug}`}>{group.name}</h2>
            <p><Translate text={descriptions[group.slug]} /></p>
            </div>
            {!group.subjects.some((subject) => subject.revisionNotesAvailable) && <span className="revision-directory-status"><Translate text={"Notes in preparation"} /></span>}
          </div>
          <ul className={`revision-directory-subjects${group.slug === "sat" ? " revision-directory-subjects-short" : ""}`}>
            {group.subjects.filter((subject) => group.slug !== "igcse" || subject.slug !== "geography").map((subject) => <li key={subject.slug}>
              {subject.revisionNotesAvailable ? <Link className="revision-directory-link" href={resourceHref("revision-notes", group, subject)}>
                <span><Translate text={subject.name} /></span><ArrowRight size={16} aria-hidden="true" />
              </Link> : <span className="revision-directory-unavailable">
                <Translate text={group.slug === "igcse" && subject.slug === "english" ? "French Language" : subject.name} /><span className="revision-directory-sr-only"><Translate text=" - notes not yet available" /></span>
              </span>}
            </li>)}
          </ul>
        </section>)}
      </div>
    </main>
  </>;
}
