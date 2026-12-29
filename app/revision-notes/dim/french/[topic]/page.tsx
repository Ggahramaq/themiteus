import { notFound, redirect } from "next/navigation";
import { EnglishTopic } from "../../english-topic";
import { FrenchChapter } from "../localized";
import notes from "../notes.en-2027.json";
import { basePath } from "../data";

export function generateStaticParams() { return [...notes.map(({ slug }) => ({ topic: slug })), { topic: "morphology" }]; }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return { title: `${notes.find(n => n.slug === topic)?.title ?? "French"} | DIM Year 9 | Themiteus Prep` };
}
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  if (topic === "morphology") redirect(`${basePath}/${notes[0].slug}`);
  const note = notes.find(n => n.slug === topic);
  if (!note) notFound();
  return <EnglishTopic note={note} notes={notes} basePath={basePath} subject="French" directory="dim-french-en-2027-pdfs" diagrams="dim-french-new-eng-diagrams" fallback={<FrenchChapter number={note.number} />} />;
}
