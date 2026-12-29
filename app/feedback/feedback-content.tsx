"use client";

import type { ReactNode } from "react";
import { useLanguage } from "../i18n/language";
import { feedbackCopy } from "./feedback-copy";

export default function FeedbackContent({ available, children }: { available: boolean; children: ReactNode }) {
  const { language } = useLanguage();
  const t = feedbackCopy[language];
  return <main id="main" className="community-page shell">
    <header className="community-hero"><p className="community-eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    {available ? children : <section className="community-section community-card feedback-done"><h2>{t.closedTitle}</h2><p>{t.closedBody}</p></section>}
  </main>;
}
