import Link from "next/link";
import { Suspense } from "react";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Translate } from "../../../../i18n/language";
import { MathTitle, MathNote, MathDownloads } from "../localized";
import { basePath, topics } from "../data";
import notes from "../notes.en-2027.json";
import russianNotes from "../notes.ru.json";
import legacyData from "../legacy.json";

const legacy: Record<string, { topic: string; section: string }> = legacyData;
export function generateStaticParams() { return [...topics.map(({ slug }) => ({ topic: slug })), ...Object.keys(legacy).map((topic) => ({ topic }))]; }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find((item) => item.slug === topic);
  return { title: note ? `${note.title} | Mathematics | DIM Year 9 | Themiteus Prep` : "Mathematics | DIM Year 9 | Themiteus Prep" };
}

export default function MathematicsTopicPage({ params }: { params: Promise<{ topic: string }> }) {
  return <Suspense fallback={<main id="main" className="economics-main" aria-busy="true" />}><MathematicsTopic params={params} /></Suspense>;
}
async function MathematicsTopic({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  if (legacy[topic]) redirect(`${basePath}/${legacy[topic].topic}#subtopic-${legacy[topic].section}`);
  const index = topics.findIndex((item) => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  const content = notes[index].content;
  return <main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes#directory-revision-notes-dim">DIM Year 9</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text="Mathematics" /></Link><ChevronRight aria-hidden="true" /><span aria-current="page"><MathTitle original={note.title} russian={russianNotes[index].title} /></span></nav>
    <article className="economics-article">
      <header className="economics-article-header"><p className="economics-eyebrow">DIM Year 9 · <Translate text="Mathematics" /></p><h1><MathTitle original={note.title} russian={russianNotes[index].title} /></h1><p>DIM Year 9 Mathematics · 2027</p><MathDownloads slug={note.slug} title={note.title} /></header>
      <MathNote slug={note.slug} original={content} russian={russianNotes[index].content} />
      <nav className="economics-next" aria-label="Topic navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text="Previous topic" /></span><strong><MathTitle original={previous.title} russian={russianNotes[index-1].title} /></strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text="Next topic" /> <ArrowRight size={16} aria-hidden="true" /></span><strong><MathTitle original={next.title} russian={russianNotes[index+1].title} /></strong></Link> : <div />}</nav>
    </article>
  </main>;
}
