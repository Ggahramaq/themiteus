"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "../biology/notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import azNotes from "./notes.az.json";
export function EnglishNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return <div lang={language}><NotesContent content={language === "az" && az ? az.content : language === "ru" ? russian : english} diagramDirectory={language === "az" ? "igcse-english-azeri-diagrams" : "english-diagrams"} /></div>;
}
export function EnglishDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="English" directory={language === "ru" ? "igcse-english-pdfs/ru" : language === "az" ? "igcse-english-pdfs/az" : "igcse-english-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-English-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
