import { notFound } from "next/navigation";
import { EnglishTopic } from "../../english-topic";
import { RussianTopic } from "../localized-note";
import notes from "../notes.en-2027.json";
import russianNotes from "../notes.ru.json";
import azerbaijaniNotes from "../notes.full-az.json";
import { basePath } from "../data";

const oldRoutes: Record<string, number> = { fonetika: 1, orfoepiya: 1, leksika: 2, "morfologiya-isim": 4 };
export function generateStaticParams() {
  return [...new Set([...notes.map(n => n.slug), ...russianNotes.map(n => n.slug), ...azerbaijaniNotes.map(n => n.slug), ...Object.keys(oldRoutes)])].map(topic => ({ topic }));
}
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return { title: `${notes.find(n => n.slug === topic)?.title ?? "Azerbaijani Language"} | DIM Year 9 | Themiteus Prep` };
}
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  let index = notes.findIndex(n => n.slug === topic);
  if (index < 0) index = Math.max(russianNotes.findIndex(n => n.slug === topic), azerbaijaniNotes.findIndex(n => n.slug === topic));
  if (index < 0 && topic in oldRoutes) index = oldRoutes[topic];
  if (index < 0 || index >= notes.length) notFound();
  return <EnglishTopic note={notes[index]} notes={notes} basePath={basePath} subject="Azerbaijani Language" directory="dim-azerbaijan-language-en-2027-pdfs" diagrams="dim-aze-new-eng-diagrams" fallback={<RussianTopic index={index} />} />;
}
