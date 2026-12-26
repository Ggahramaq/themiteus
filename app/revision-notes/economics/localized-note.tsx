"use client";

import { useLanguage } from "../../i18n/language";
import { DownloadPdf } from "./download-pdf";
import { NotesContent } from "./notes-content";
import { NotesContent as AzerbaijaniContent } from "./notes-content.az";
import azNotes from "./notes.az.json";

export function LocalizedEconomicsNote({ english, russian, slug }: { english: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const isRussian = language === "ru";
  const az = azNotes.find(n => n.slug === slug);
  return language === "az" && az ? <div lang="az"><AzerbaijaniContent content={az.content} /></div> : <div lang={isRussian ? "ru" : "en"}><NotesContent content={isRussian ? russian : english} /></div>;
}

export function LocalizedEconomicsDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  const isRussian = language === "ru";
  return <DownloadPdf key={language} slug={slug} title={title} directory={isRussian ? "economics-pdfs/ru" : language === "az" ? "economics-pdfs/az" : "economics-pdfs"} filename={language !== "en" ? `Themiteus-Prep-IGCSE-Economics-${slug}-${language.toUpperCase()}.pdf` : undefined} />;
}
