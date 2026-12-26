"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "../biology/notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import azNotes from "./notes.az.json";
export function MathsNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return <div lang={language}><NotesContent content={language === "az" && az ? az.content : language === "ru" ? russian : english} diagramDirectory={language === "az" ? "igcse-math-extended-azeri-diagrams" : "mathematics-extended-new-diagrams"} /></div>;
}
export function MathsDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="Maths: Extended" directory={language === "ru" ? "igcse-maths-extended-pdfs/ru" : language === "az" ? "igcse-maths-extended-pdfs/az" : "igcse-maths-extended-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Maths-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
