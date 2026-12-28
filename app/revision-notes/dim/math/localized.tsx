"use client";
import { useLanguage } from "../../../i18n/language";
import { Translate } from "../../../i18n/language";
import { NotesContent } from "./notes-content.en-2027";
import { NotesContent as RussianContent } from "./notes-content.ru";
import { DownloadPdf } from "../../economics/download-pdf";
import { NotesContent as AzerbaijaniContent } from "./notes-content.az-full";
import azerbaijaniNotes from "./notes.full-az.json";
export function MathTitle({ original, russian }: { original: string; russian: string }) {
  const { language } = useLanguage();
  const index = russianTitles.indexOf(russian);
  return language === "ru" ? russian : language === "az" && index >= 0 ? azerbaijaniNotes[index].title : <Translate text={original} />;
}
import russianNotes from "./notes.ru.json";
const russianTitles = russianNotes.map(n => n.title);
export function MathNote({ original, russian, slug }: { original: string; russian: string; slug: string }) {
  const { language } = useLanguage();
  const index = azerbaijaniNotes.findIndex(n => n.slug === slug);
  return language === "ru" ? <div lang="ru"><RussianContent content={russian} /></div> : language === "az" && index >= 0 ? <div lang="az"><AzerbaijaniContent content={azerbaijaniNotes[index].content} /></div> : <div lang="en"><NotesContent content={original} /></div>;
}
export function MathDownloads({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  const ru = language === "ru";
  const az = language === "az";
  return <><DownloadPdf key={language} slug={slug} title={title} subject="Mathematics" qualification="DIM-Year-9" directory={ru ? "dim-mathematics-pdfs/ru" : az ? "dim-mathematics-pdfs/az-full" : "dim-math-en-2027-pdfs"} filename={ru || az ? `Themiteus-Prep-DIM-Mathematics-${slug}-${ru ? "RU" : "AZ"}.pdf` : undefined} /><p><a href={ru ? "/revision-notes-complete/dim-math-ru.pdf" : az ? "/revision-notes-complete/dim-math-az.pdf" : "/dim-math-en-2027-pdfs/full-subject.pdf"} download><Translate text="Download complete mathematics notes" /></a></p></>;
}
