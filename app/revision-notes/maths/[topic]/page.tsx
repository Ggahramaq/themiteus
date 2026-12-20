import { Translate } from "../../../i18n/language";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { DownloadPdf } from "../../economics/download-pdf";
import { NotesContent } from "../../biology/notes-content";
import { basePath, topics } from "../data";
import notes from "../notes.json";

export function generateStaticParams() { return topics.map(({ slug }) => ({ topic: slug })); }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find(item => item.slug === topic);
  return { title: note ? `${note.title} | IGCSE Mathematics Extended | Themiteus Prep` : "Mathematics Extended | Themiteus Prep" };
}
export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const index = topics.findIndex(item => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes">IGCSE</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text="Maths: Extended" /></Link><ChevronRight aria-hidden="true" /><span aria-current="page">{note.title}</span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">IGCSE <Translate text="Maths: Extended" /> · <Translate text="Chapter" /> {note.chapter}</p><h1>{note.title}</h1><p>Cambridge IGCSE Mathematics 0580 Extended · Examinations 2025–2027</p><DownloadPdf slug={note.slug} title={note.title} subject="Maths: Extended" directory="igcse-maths-extended-pdfs" /></header>
      <NotesContent content={notes[index].content} diagramDirectory="mathematics-extended-new-diagrams" />
      <nav className="economics-next" aria-label="Chapter navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text="Previous chapter" /></span><strong>{previous.title}</strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text="Next chapter" /> <ArrowRight size={16} aria-hidden="true" /></span><strong>{next.title}</strong></Link> : <div />}</nav>
    </article>
  </main>;
}
