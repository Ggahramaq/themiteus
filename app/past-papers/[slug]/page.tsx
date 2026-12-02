import ResourcePage from "../../resource-page";
import { subjects } from "../../subjects";
import { isPaperSubject } from "../paper-data";
import PaperArchive from "../paper-archive";
import { redirect } from "next/navigation";
import { isSyllabusSubject } from "../syllabus-config";

export function generateStaticParams() {
  return subjects.map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (isSyllabusSubject(slug)) redirect(`/past-papers/igcse/${slug}`);
  if (isPaperSubject(slug)) return <PaperArchive subject={slug} />;
  return <ResourcePage type="past-papers" params={Promise.resolve({ slug })} />;
}
