import { Translate } from "../../../i18n/language";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { BiologyNote, BiologyDownload } from "../localized";
import { basePath, topics } from "../data";
import notes from "../notes.json";
import russianNotes from "../notes.ru.json";

export function generateStaticParams() { return topics.map(({ slug }) => ({ topic: slug })); }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find(item => item.slug === topic);
  return { title: note ? `${note.title} | IGCSE Biology | Themiteus Prep` : "Biology | Themiteus Prep" };
}
export default function Page({ params }: { params: Promise<{ topic: string }> }) {
  return <Suspense fallback={<main id="main" className="economics-main" aria-busy="true" />}><Topic params={params} /></Suspense>;
}
async function Topic({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  if (topic === "protein-synthesis") redirect(`${basePath}/cell-division-and-inheritance`);
  const index = topics.findIndex(item => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  const topicLabel = note.chapter === null ? <Translate text="Additional topic" /> : <><Translate text="Chapter" /> {note.chapter}</>;
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text={"Home"} /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes">IGCSE</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text={"Biology"} /></Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text={"Revision Notes"} /></Link><ChevronRight aria-hidden="true" /><span aria-current="page"><Translate text={note.title} /></span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">IGCSE <Translate text="Biology" /> · {topicLabel}</p><h1><Translate text={note.title} /></h1><p><Translate text="Revision notes" /> · {topicLabel}</p><BiologyDownload slug={note.slug} title={note.title} /></header>
      <BiologyNote slug={note.slug} english={notes[index].content} russian={russianNotes[index].content} />
      <nav className="economics-next" aria-label="Chapter navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text={"Previous chapter"} /></span><strong><Translate text={previous.title} /></strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text={"Next chapter"} />{" "}<ArrowRight size={16} aria-hidden="true" /></span><strong><Translate text={next.title} /></strong></Link> : <div />}</nav>
    </article>
  </main>;
}
