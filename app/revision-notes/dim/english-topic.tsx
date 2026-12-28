"use client";

import Link from "next/link";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "../biology/notes-content";
import { DownloadPdf } from "../economics/download-pdf";

type Note = { number: number; slug: string; title: string; content: string };

export function EnglishTopic({ note, notes, basePath, subject, directory, diagrams, fallback }: { note: Note; notes: Note[]; basePath: string; subject: string; directory: string; diagrams: string; fallback: React.ReactNode }) {
  const { language, t } = useLanguage();
  if (language !== "en") return fallback;
  const previous = notes[note.number - 2], next = notes[note.number];
  return <main id="main" className="economics-main"><article className="economics-article">
    <header className="economics-article-header"><p className="economics-eyebrow">DIM Year 9 - {subject}</p><h1>{note.title}</h1><p>{t("Topic")} {note.number} {t("of")} {notes.length}</p><DownloadPdf slug={note.slug} title={note.title} subject={subject} qualification="DIM-Year-9" directory={directory} /></header>
    <NotesContent content={note.content} diagramDirectory={diagrams} />
    <nav className="economics-next" aria-label="Topic navigation">{previous ? <Link href={`${basePath}/${previous.slug}`}><span>{t("Previous topic")}</span><strong>{previous.title}</strong></Link> : <div />}{next ? <Link href={`${basePath}/${next.slug}`}><span>{t("Next topic")}</span><strong>{next.title}</strong></Link> : <div />}</nav>
  </article></main>;
}
