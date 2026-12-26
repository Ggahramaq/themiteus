"use client";

import { useLanguage } from "../../../i18n/language";
import { DownloadPdf } from "../../economics/download-pdf";
import { NotesContent } from "../../biology/notes-content";
import Link from "next/link";
import russianNotes from "./notes.ru.json";
import azerbaijaniFull from "./notes.full-az.json";

export function LocalizedDownload({ slug, title, hasAzerbaijani }: { slug: string; title: string; hasAzerbaijani: boolean }) {
  const { language } = useLanguage();
  const directory = language === "az" && hasAzerbaijani ? "dim-azerbaijani-pdfs/az" : "dim-azerbaijani-pdfs";
  return <DownloadPdf slug={slug} title={title} subject="Azerbaijani-Language" qualification="DIM-Year-9" directory={directory} />;
}

export function LocalizedNote({ original, azerbaijani }: { original: string; azerbaijani?: string }) {
  const { language } = useLanguage();
  const missing = language === "az" && !azerbaijani;
  return <>
    {missing && <p className="dim-translation-notice" lang="az">Bu mövzunun Azərbaycan dilinə tərcüməsi hələ hazırlanır. Hazırda orijinal qeydlər göstərilir.</p>}
    <div className="economics-content dim-azerbaijani-content" lang={language === "az" && azerbaijani ? "az" : "en"} dangerouslySetInnerHTML={{ __html: language === "az" && azerbaijani ? azerbaijani : original }} />
  </>;
}

export function RussianTopic({ index }: { index: number }) {
  const { language, t } = useLanguage();
  const az = language === "az", collection = az ? azerbaijaniFull : russianNotes;
  const note = collection[index], previous = collection[index-1], next = collection[index+1];
  if (language === "en") return <main id="main" className="economics-main"><article className="economics-article"><p>This topic is available in Russian and Azerbaijani.</p><Link href="/revision-notes/dim/azerbaijan-language/fonetika">{t("Azerbaijani Language")}</Link></article></main>;
  return <main id="main" className="economics-main" lang={az ? "az" : "ru"}><article className="economics-article"><header className="economics-article-header"><p className="economics-eyebrow">DİM · Azərbaycan dili · 9</p><h1>{note.title}</h1><DownloadPdf key={language} slug={note.slug} title={note.slug} subject="Azerbaijani-Language" qualification="DIM-Year-9" directory={az ? "dim-azerbaijani-pdfs/az-full" : "dim-azerbaijani-pdfs/ru"} filename={`Themiteus-Prep-DIM-Azerbaijani-${note.slug}-${az ? "AZ" : "RU"}.pdf`} /></header><NotesContent content={note.content} diagramDirectory={az ? "dim-azerbaijan-azeri-diagrams" : "dim-azerbaijan-russian-diagrams"} /><nav className="economics-next" aria-label={az ? "Mövzular" : "Навигация по темам"}>{previous ? <Link href={`/revision-notes/dim/azerbaijan-language/${previous.slug}`}>{previous.title}</Link> : <div />}{next ? <Link href={`/revision-notes/dim/azerbaijan-language/${next.slug}`}>{next.title}</Link> : <div />}</nav></article></main>;
}

export function ExistingLanguagePage({ children, russianIndex }: { children: React.ReactNode; russianIndex: number }) {
  const { language } = useLanguage();
  return language === "ru" || language === "az" ? <RussianTopic index={russianIndex} /> : children;
}
