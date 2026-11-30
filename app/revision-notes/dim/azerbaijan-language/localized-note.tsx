"use client";

import { useLanguage } from "../../../i18n/language";
import { DownloadPdf } from "../../economics/download-pdf";

export function LocalizedDownload({ slug, title, hasAzerbaijani }: { slug: string; title: string; hasAzerbaijani: boolean }) {
  const { language } = useLanguage();
  const directory = language === "az" && hasAzerbaijani ? "dim-azerbaijani-pdfs/az" : "dim-azerbaijani-pdfs";
  return <DownloadPdf slug={slug} title={title} subject="Azerbaijani-Language" qualification="DIM-Year-9" directory={directory} />;
}

export function LocalizedNote({ original, azerbaijani }: { original: string; azerbaijani?: string }) {
  const { language } = useLanguage();
  const missing = language === "az" && !azerbaijani;
  return <>
    {missing && <p className="dim-translation-notice" lang="az">Bu mövzunun Azərbaycan dilinə tərcüməsi hələ hazırlanır. Hazırda orijinal qeydlər göstərilir.</p>}
    <div className="economics-content dim-azerbaijani-content" lang={language === "az" && azerbaijani ? "az" : "en"} dangerouslySetInnerHTML={{ __html: language === "az" && azerbaijani ? azerbaijani : original }} />
  </>;
}
