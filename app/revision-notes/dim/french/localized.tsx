"use client";
import { useLanguage } from "../../../i18n/language";
import { NotesContent } from "../../biology/notes-content";
import { DownloadPdf } from "../../economics/download-pdf";
import azerbaijaniNotes from "./notes.full-az.json";

type Chapter = { number: number; title: string; content: string };
export function FrenchTitle({ original }: { original: string }) {
  const { language } = useLanguage();
  return language === "ru" ? "Французский язык - 13 тем" : language === "az" ? "Fransız dili - 13 mövzu" : original;
}
export function FrenchSubtitle({ englishTitle, number, total }: { englishTitle: string; number: number; total: number }) {
  const { language, t } = useLanguage();
  return language === "ru" ? "DİM · 9-й класс · Конспект" : language === "az" ? "DİM · 9-cu sinif · Konspekt" : <>{t(englishTitle)} · {t("Revision notes")} · {t("Topic")} {number} {t("of")} {total}</>;
}
export function FrenchNotes({ html, chapters }: { html: string; chapters: Chapter[] }) {
  const { language } = useLanguage();
  if (language === "en") return <div className="economics-content dim-azerbaijani-content" lang="en" dangerouslySetInnerHTML={{ __html: html }} />;
  const az = language === "az", selected = az ? azerbaijaniNotes : chapters, heading = az ? "Mündəricat" : "Содержание";
  return <div lang={language}><nav className="economics-content" aria-label={heading}><h2>{heading}</h2><ol>{selected.map(chapter => <li key={chapter.number}><a href={`#chapter-${chapter.number}`}>{chapter.title}</a></li>)}</ol></nav>{selected.map(chapter => <section key={chapter.number} id={`chapter-${chapter.number}`}><div className="economics-content"><h2>{az ? "Mövzu" : "Chapitre"} {chapter.number}. {chapter.title}</h2></div><NotesContent content={chapter.content} diagramDirectory={az ? "dim-french-azeri-diagrams" : "dim-french-russian-diagrams"} /></section>)}</div>;
}
export function FrenchDownload({ slug, title }: { slug: string; title: string }) {
  const { language } = useLanguage();
  return <DownloadPdf key={language} slug={slug} title={title} subject="French" qualification="DIM-Year-9" directory={language === "ru" ? "dim-french-pdfs/ru" : language === "az" ? "dim-french-pdfs/az-full" : "dim-french-pdfs"} filename={language === "en" ? undefined : `Themiteus-Prep-DIM-Year-9-French-${language.toUpperCase()}.pdf`} />;
}
