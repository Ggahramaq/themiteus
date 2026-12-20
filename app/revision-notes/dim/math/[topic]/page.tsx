import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Translate } from "../../../../i18n/language";
import { DownloadPdf } from "../../../economics/download-pdf";
import { basePath, topics } from "../data";
import notes from "../notes.json";
import { NotesContent } from "../notes-content";
import legacyData from "../legacy.json";

const legacy: Record<string, { topic: string; section: string }> = legacyData;
export function generateStaticParams() { return [...topics.map(({ slug }) => ({ topic: slug })), ...Object.keys(legacy).map((topic) => ({ topic }))]; }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find((item) => item.slug === topic);
  return { title: note ? `${note.title} | Mathematics | DIM Year 9 | Themiteus Prep` : "Mathematics | DIM Year 9 | Themiteus Prep" };
}

export default async function MathematicsTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  if (legacy[topic]) redirect(`${basePath}/${legacy[topic].topic}#subtopic-${legacy[topic].section}`);
  const index = topics.findIndex((item) => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  const content = notes[index].content;
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes#directory-revision-notes-dim">DIM Year 9</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text="Mathematics" /></Link><ChevronRight aria-hidden="true" /><span aria-current="page"><Translate text={note.title} /></span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">DIM Year 9 · <Translate text="Mathematics" /></p><h1><Translate text={note.title} /></h1><p>DIM Year 9 Mathematics · 2027</p><DownloadPdf slug={note.slug} title={note.title} subject="Mathematics" qualification="DIM-Year-9" directory="dim-mathematics-pdfs" /><p><a href="/dim-mathematics-pdfs/full-subject.pdf" download><Translate text="Download complete mathematics notes" /></a></p></header>
      <NotesContent content={content} />
      <nav className="economics-next" aria-label="Topic navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text="Previous topic" /></span><strong><Translate text={previous.title} /></strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text="Next topic" /> <ArrowRight size={16} aria-hidden="true" /></span><strong><Translate text={next.title} /></strong></Link> : <div />}</nav>
    </article>
  </main>;
}
