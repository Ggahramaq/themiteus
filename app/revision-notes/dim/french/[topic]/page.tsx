import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Translate } from "../../../../i18n/language";
import { DownloadPdf } from "../../../economics/download-pdf";
import { basePath, topics } from "../data";
import notes from "../notes.json";

export function generateStaticParams() { return topics.map(({ slug }) => ({ topic: slug })); }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find((item) => item.slug === topic);
  return { title: note ? `${note.title} | French | DIM Year 9 | Themiteus Prep` : "French | DIM Year 9 | Themiteus Prep" };
}

export default async function FrenchTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const index = topics.findIndex((item) => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  // The shared page header supplies the title; retain the complete heading in the source and PDF.
  const html = notes[note.slug as keyof typeof notes].replace(/^<h1>[^\n]*<\/h1>\n/, "");
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes#directory-revision-notes-dim">DIM Year 9</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text="French" /></Link><ChevronRight aria-hidden="true" /><span aria-current="page">{note.title}</span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">DIM Year 9 · <Translate text="French" /></p><h1>{note.title}</h1><p><Translate text={note.englishTitle} /> · <Translate text="Revision notes" /> · <Translate text="Topic" /> {note.number} <Translate text="of" /> {topics.length}</p><DownloadPdf slug={note.slug} title={note.title} subject="French" qualification="DIM-Year-9" directory="dim-french-pdfs" /></header>
      <div className="economics-content dim-azerbaijani-content" dangerouslySetInnerHTML={{ __html: html }} />
      {(previous || next) && <nav className="economics-next" aria-label="Topic navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text="Previous topic" /></span><strong>{previous.title}</strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text="Next topic" /> <ArrowRight size={16} aria-hidden="true" /></span><strong>{next.title}</strong></Link> : <div />}</nav>}
    </article>
  </main>;
}
