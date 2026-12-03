"use client";

import { useLanguage } from "../../../i18n/language";

export default function MathematicsNoteContent({ html }: { html: string }) {
  const { t, language } = useLanguage();
  // Only the generated navigation heading is translated; the source notes stay in English.
  const contents = t("Contents").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
  return <div className="economics-content dim-azerbaijani-content dim-mathematics-content" lang="en" dangerouslySetInnerHTML={{ __html: html.replace("<h2>Contents</h2>", `<h2 lang="${language}">${contents}</h2>`) }} />;
}
