import { Translate } from "./i18n/language";
import { examGroups, type ResourceType } from "./exam-groups";
import ExamDirectorySection from "./exam-directory-section";
import SiteHeader from "./site-header";

const descriptions = {
  "revision-notes": {
    dim: "Revision materials to support your DIM Year 9 graduation exam preparation.",
    "dim-year-11": "Revision materials to support your DIM Year 11 graduation exam preparation.",
    igcse: "Explore subject-specific revision notes for your IGCSE studies.",
    sat: "Build your knowledge for the Digital SAT.",
  },
  "past-papers": {
    dim: "Past papers to support your DIM Year 9 graduation exam preparation.",
    "dim-year-11": "Past papers to support your DIM Year 11 graduation exam preparation.",
    igcse: "Explore subject-specific past papers for your IGCSE examinations.",
    sat: "Practise and prepare for the Digital SAT.",
  },
} as const;

export default function ResourceDirectory({ type }: { type: ResourceType }) {
  const label = type === "revision-notes" ? "Revision Notes" : "Past Papers";
  const summary = type === "revision-notes"
    ? "Everything you need to understand, revise, and master your subjects."
    : "Practise with past exam papers, build confidence, and prepare for your exams.";
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <main id="main" className="revision-directory shell">
      <header className="revision-directory-intro">
        <p className="section-label">Themiteus prep</p>
        <h1><Translate text={label} /></h1>
        <p className="revision-directory-summary"><Translate text={summary} /></p>
      </header>
      <div className="revision-directory-sections">
        {examGroups.map((group) => <ExamDirectorySection key={group.slug} group={group} type={type} description={descriptions[type][group.slug]} />)}
      </div>
    </main>
  </>;
}
