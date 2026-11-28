import { Translate } from "../i18n/language";
import { examGroups } from "../exam-groups";
import ExamDirectorySection from "../exam-directory-section";
import SiteHeader from "../site-header";

const descriptions = {
  dim: "Revision materials to support your DIM Year 9 graduation exam preparation.",
  "dim-year-11": "Revision materials to support your DIM Year 11 graduation exam preparation.",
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
        {examGroups.map((group) => <ExamDirectorySection key={group.slug} group={group} type="revision-notes" description={descriptions[group.slug]} />)}
      </div>
    </main>
  </>;
}
