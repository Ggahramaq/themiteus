"use client";

import Link from "next/link";
import { useLanguage } from "../../../i18n/language";
import { NotesContent } from "../../biology/notes-content";
import { DownloadPdf } from "../../economics/download-pdf";
import russianNotes from "./notes.ru.json";
import azerbaijaniNotes from "./notes.full-az.json";
import { basePath, topics } from "./data";

export function FrenchChapter({ number }: { number: number }) {
  const { language, t } = useLanguage();
  const chapters = language === "az" ? azerbaijaniNotes : russianNotes;
  const chapter = chapters[number - 1];
  const previous = chapters[number - 2];
  const next = chapters[number];
  return <main id="main" className="economics-main"><article className="economics-article">
    <header className="economics-article-header"><p className="economics-eyebrow">{t("DIM Year 9 Revision Notes")} · {t("French")}</p><h1>{chapter.title}</h1><p>{t("Topic")} {number} {t("of")} {chapters.length}</p><DownloadPdf key={language} slug={topics[number - 1].slug} title={chapter.title} subject="French" qualification="DIM-Year-9" directory={`dim-french-${language}-chapter-pdfs`} /></header>
    <div lang={language}><NotesContent content={chapter.content} diagramDirectory={language === "az" ? "dim-french-azeri-diagrams" : "dim-french-russian-diagrams"} /></div>
    <nav className="economics-next" aria-label={t("Topics")}>
      {previous ? <Link href={`${basePath}/${topics[number - 2].slug}`}><span>{t("Previous topic")}</span><strong>{previous.title}</strong></Link> : <div />}
      {next ? <Link href={`${basePath}/${topics[number].slug}`}><span>{t("Next topic")}</span><strong>{next.title}</strong></Link> : <div />}
    </nav>
  </article></main>;
}
