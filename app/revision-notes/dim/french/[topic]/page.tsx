import { notFound } from "next/navigation";
import { EnglishTopic } from "../../english-topic";
import { FrenchNotes, FrenchDownload } from "../localized";
import notes from "../notes.en-2027.json";
import oldNotes from "../notes.json";
import russianNotes from "../notes.ru.json";
import { basePath } from "../data";

export function generateStaticParams() { return [...notes.map(({ slug }) => ({ topic: slug })), { topic: "morphology" }]; }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return { title: `${notes.find(n => n.slug === topic)?.title ?? "French"} | DIM Year 9 | Themiteus Prep` };
}
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topic === "morphology" ? notes[0] : notes.find(n => n.slug === topic);
  if (!note) notFound();
  const fallback = <main id="main" className="economics-main"><article className="economics-article"><header className="economics-article-header"><h1>French</h1><FrenchDownload slug="morphology" title="French" /></header><FrenchNotes html={oldNotes.morphology} chapters={russianNotes} /></article></main>;
  return <EnglishTopic note={note} notes={notes} basePath={basePath} subject="French" directory="dim-french-en-2027-pdfs" diagrams="dim-french-new-eng-diagrams" fallback={fallback} />;
}
