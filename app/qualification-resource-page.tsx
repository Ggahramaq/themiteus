import { Translate } from "./i18n/language";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { examGroups, qualificationSubjects, type Qualification, type ResourceType } from "./exam-groups";
import SiteHeader from "./site-header";

async function SubjectContent({ type, qualification, params }: { type: ResourceType; qualification: Qualification; params: Promise<{ subject: string }> }) {
  const { subject: slug } = await params;
  const subject = qualificationSubjects(qualification).find((item) => item.slug === slug);
  if (!subject) notFound();
  const label = type === "revision-notes" ? "Revision Notes" : "Past Papers";
  const group = examGroups.find((item) => item.slug === qualification)!;

  return <>
    <p className="section-label">Themiteus prep · <Translate text={group.name} /></p>
    <h1><Translate text={subject.resourceLabel} /> · <Translate text={label} /></h1>
    <p><Translate text={"These resources are not available yet."} /></p>
    <Link className="resource-back" href={`/${type}`}>← <Translate text="All" /> <Translate text={label} /></Link>
  </>;
}

export default function QualificationResourcePage({ type, qualification, params }: { type: ResourceType; qualification: Qualification; params: Promise<{ subject: string }> }) {
  const label = type === "revision-notes" ? "Revision Notes" : "Past Papers";
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <main id="main" className="resource-page shell">
      <Suspense fallback={<><p className="section-label">Themiteus prep · {qualification.toUpperCase()}</p><h1>{label}</h1><p role="status"><Translate text={"Loading subject…"} /></p></>}>
        <SubjectContent type={type} qualification={qualification} params={params} />
      </Suspense>
    </main>
  </>;
}
