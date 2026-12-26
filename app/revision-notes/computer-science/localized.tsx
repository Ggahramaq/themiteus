"use client";
import { useLanguage } from "../../i18n/language";
import { NotesContent } from "./notes-content";
import { NotesContent as RussianNotes } from "./notes-content.ru";
import { DownloadPdf } from "../economics/download-pdf";
import { NotesContent as AzerbaijaniContent } from "./notes-content.az";
import azNotes from "./notes.az.json";

export function ComputerScienceNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const az=azNotes.find(n=>n.slug===slug);
  return language === "az" && az ? <div lang="az"><AzerbaijaniContent content={az.content} /></div> : language === "ru" ? <div lang="ru"><RussianNotes content={russian} /></div> : <div lang="en"><NotesContent content={english} /></div>;
}

export function ComputerScienceDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="Computer-Science" directory={language === "ru" ? "computer-science-pdfs/ru" : language === "az" ? "computer-science-pdfs/az" : "computer-science-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Computer-Science-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
