import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { Translate } from "../../../../i18n/language";
import { LocalizedDownload, LocalizedNote, RussianTopic, ExistingLanguagePage } from "../localized-note";
import { basePath, topics } from "../data";
import notes from "../notes.json";
import translations from "../notes-az.json";
import russianNotes from "../notes.ru.json";
import azerbaijaniFull from "../notes.full-az.json";

export function generateStaticParams() { return [...topics, ...russianNotes, ...azerbaijaniFull].map(({ slug }) => ({ topic: slug })); }
export async function generateMetadata({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const note = topics.find(item => item.slug === topic) ?? russianNotes.find(item => item.slug === topic) ?? azerbaijaniFull.find(item => item.slug === topic);
  return { title: `${note?.title ?? "Azerbaijani Language"} | DIM Year 9 | Themiteus Prep` };
}
export default function Page({ params }: { params: Promise<{ topic: string }> }) {
  return <Suspense fallback={<main id="main" className="economics-main" aria-busy="true" />}><Topic params={params} /></Suspense>;
}
async function Topic({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  const russianIndex = Math.max(russianNotes.findIndex(item => item.slug === topic), azerbaijaniFull.findIndex(item => item.slug === topic));
  if (russianIndex >= 0) return <RussianTopic index={russianIndex} />;
  const index = topics.findIndex(item => item.slug === topic);
  if (index < 0) notFound();
  const note = topics[index], previous = topics[index - 1], next = topics[index + 1];
  const html = notes[note.slug as keyof typeof notes];
  const azerbaijani = (translations as Record<string, string | undefined>)[note.slug];
  const russianIndexBySlug: Record<string, number> = { fonetika: 1, orfoepiya: 1, leksika: 2, "morfologiya-isim": 4 };
  return <ExistingLanguagePage russianIndex={russianIndexBySlug[note.slug] ?? 0}><main id="main" className="economics-main">
    <nav className="economics-breadcrumbs" aria-label="Breadcrumb"><Link href="/"><Translate text="Home" /></Link><ChevronRight aria-hidden="true" /><Link href="/revision-notes">DIM Year 9</Link><ChevronRight aria-hidden="true" /><Link href={basePath}><Translate text="Azerbaijani Language" /></Link><ChevronRight aria-hidden="true" /><span aria-current="page">{note.title}</span></nav>
    <article className="economics-article"><header className="economics-article-header"><p className="economics-eyebrow">DIM Year 9 · <Translate text="Azerbaijani Language" /></p><h1>{note.title}</h1><p><Translate text="Revision notes" /> · <Translate text="Topic" /> {note.number} <Translate text="of" /> {topics.length}</p><LocalizedDownload slug={note.slug} title={note.title} hasAzerbaijani={Boolean(azerbaijani)} /></header>
      <LocalizedNote original={html} azerbaijani={azerbaijani} />
      <nav className="economics-next" aria-label="Topic navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span><ArrowLeft size={16} aria-hidden="true" /> <Translate text="Previous topic" /></span><strong>{previous.title}</strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span><Translate text="Next topic" /> <ArrowRight size={16} aria-hidden="true" /></span><strong>{next.title}</strong></Link> : <div />}</nav>
    </article>
  </main></ExistingLanguagePage>;
}
