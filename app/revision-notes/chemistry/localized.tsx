"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "../biology/notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import azNotes from "./notes.az.json";

export function ChemistryNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return <div lang={language}><NotesContent content={language === "az" && az ? az.content : language === "ru" ? russian : english} diagramDirectory={language === "az" ? "igcse-chemistry-azeri-diagrams" : "chemistry-new-diagrams"} /></div>;
}
export function ChemistryDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="Chemistry" directory={language === "ru" ? "igcse-chemistry-pdfs/ru" : language === "az" ? "igcse-chemistry-pdfs/az" : "igcse-chemistry-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Chemistry-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
