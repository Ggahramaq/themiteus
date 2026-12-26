"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent as RussianContent } from "./notes-content.ru";
import { NotesContent } from "./notes-content";
import { DownloadPdf } from "../economics/download-pdf";
import { NotesContent as AzerbaijaniContent } from "./notes-content.az";
import azNotes from "./notes.az.json";
export function LocalizedPhysicsNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return language === "az" && az ? <div lang="az"><AzerbaijaniContent content={az.content} /></div> : language === "ru" ? <div lang="ru"><RussianContent content={russian} /></div> : <div lang="en"><NotesContent content={english} /></div>;
}
export function LocalizedPhysicsDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="Physics" directory={language === "ru" ? "physics-pdfs/ru" : language === "az" ? "physics-pdfs/az" : "physics-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Physics-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
