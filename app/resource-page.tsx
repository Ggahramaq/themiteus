import { Translate } from "./i18n/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import SiteHeader from "./site-header";
import { subjects } from "./subjects";
import { examGroups } from "./exam-groups";
import ExamDirectorySection from "./exam-directory-section";

type ResourceType = "revision-notes" | "past-papers";

function ResourceContent({ type, slug }: { type: ResourceType; slug?: string }) {
  const subject = slug ? subjects.find((item) => item.slug === slug) : undefined;
  if (slug && !subject) notFound();
  const label = type === "revision-notes" ? "Revision Notes" : "Past Papers";

  return <>
      <p className="section-label">Themiteus prep</p>
      <h1>{subject && <><Translate text={subject.name} /> · </>}<Translate text={label} /></h1>
      <p><Translate text={"These resources are not available yet."} /></p>
      {!subject && <nav className="resource-subjects" aria-label={`${label} by subject`}>
        {subjects.map((item) => <Link key={item.slug} href={`/${type}/${item.slug}`}><Translate text={item.name} /></Link>)}
      </nav>}
      {!subject && type === "past-papers" && <div className="revision-directory-sections">
        {examGroups.filter((group) => group.slug === "dim" || group.slug === "dim-year-11").map((group) => <ExamDirectorySection key={group.slug} group={group} type="past-papers" />)}
      </div>}
      {subject && <Link className="resource-back" href={`/${type}`}>← <Translate text="All" /> <Translate text={label} /></Link>}
  </>;
}

async function SubjectContent({ type, params }: { type: ResourceType; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ResourceContent type={type} slug={slug} />;
}

export default function ResourcePage({ type, params }: { type: ResourceType; params?: Promise<{ slug: string }> }) {
  const label = type === "revision-notes" ? "Revision Notes" : "Past Papers";
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <main id="main" className="resource-page shell">
      {params ? <Suspense fallback={<><p className="section-label">Themiteus prep</p><h1>{label}</h1><p role="status"><Translate text={"Loading subject…"} /></p></>}>
        <SubjectContent type={type} params={params} />
      </Suspense> : <ResourceContent type={type} />}
    </main>
  </>;
}
