"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "./notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import azNotes from "./notes.az.json";
export function BiologyNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az = azNotes.find(n=>n.slug===slug);
  return <div lang={language}><NotesContent content={language === "az" && az ? az.content : language === "ru" ? russian : english} diagramDirectory={language === "az" ? "igcse-bio-azeri-diagrams" : "biology-new-diagrams"} /></div>;
}
export function BiologyDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="Biology" directory={language === "ru" ? "biology-pdfs/ru" : language === "az" ? "biology-pdfs/az" : "biology-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Biology-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
