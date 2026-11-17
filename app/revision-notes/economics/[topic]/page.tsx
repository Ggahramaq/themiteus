import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { basePath, topics } from "../data";
import { NotesContent } from "../notes-content";
import { DownloadPdf } from "../download-pdf";
import notes from "../notes.json";

export function generateStaticParams() { return topics.map(({ slug }) => ({ topic: slug })); }

export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find((item) => item.slug === topic);
  return { title: note ? `${note.title} | IGCSE Economics | Themiteus prep` : "Economics | Themiteus prep" };
}

export default async function Page({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const index = topics.findIndex((item) => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes">IGCSE</Link><ChevronRight aria-hidden="true" /><Link href={basePath}>Economics</Link><ChevronRight aria-hidden="true" /><Link href={basePath}>Revision Notes</Link><ChevronRight aria-hidden="true" /><span aria-current="page">{note.title}</span>
    </nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">IGCSE Economics {note.chapter && <> · Chapter {note.chapter}</>}</p><h1>{note.title}</h1><p>Revision notes <span aria-hidden="true">·</span> Topic {note.number} of {topics.length}</p><DownloadPdf slug={note.slug} title={note.title} /></header>
      <NotesContent content={notes[index].content} />
      <nav className="economics-next" aria-label="Topic navigation">
        {previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> Previous topic</span><strong>{previous.title}</strong></Link> : <div />}
        {next ? <Link href={`${basePath}/${next.slug}`}><span>Next topic <ArrowRight size={16} aria-hidden="true" /></span><strong>{next.title}</strong></Link> : <div />}
      </nav>
    </article>
  </main>;
}
