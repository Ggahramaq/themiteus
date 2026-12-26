"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "../biology/notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import azNotes from "./notes.az.json";
export function FrenchNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return <div lang={language}><NotesContent content={language === "az" && az ? az.content : language === "ru" ? russian : english} diagramDirectory={language === "az" ? "igcse-french-azeri-diagrams" : "french-diagrams"} /></div>;
}
export function FrenchDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="French" directory={language === "ru" ? "igcse-french-pdfs/ru" : language === "az" ? "igcse-french-pdfs/az" : "igcse-french-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-French-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
