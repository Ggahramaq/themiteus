"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "../i18n/language";
import { reviewExams, type PublicReview, type ReviewExam } from "../lib/reviews";
import ReviewCard from "./review-card";
import { reviewsCopy } from "./reviews-copy";

const pageSize = 12;
const writeReview = "/feedback?mode=review";

export default function ReviewsContent({ reviews, failed }: { reviews: PublicReview[]; failed: boolean }) {
  const { language } = useLanguage();
  const t = reviewsCopy[language];
  const [exam, setExam] = useState<ReviewExam | "all">("all");
  const [shown, setShown] = useState(pageSize);
  const matching = exam === "all" ? reviews : reviews.filter((review) => review.exam === exam);

  return <main id="main" lang={language} className="reviews-page shell">
    <header className="reviews-hero">
      <p className="community-eyebrow">{t.eyebrow}</p>
      <h1>{t.title[0]}<span>{t.title[1]}</span>{t.title[2]}</h1>
      <p>{t.intro}</p>
      <Link className="community-button" href={writeReview}>{t.write}</Link>
    </header>

    <section className="reviews-community" aria-labelledby="reviews-community-title">
      <h2 id="reviews-community-title">{t.community}</h2>
      <p className="reviews-community-note">{t.communityNote}</p>

      {reviews.length > 0 ? <>
        <div className="reviews-filters" role="group" aria-label={t.filter}>
          {(["all", ...reviewExams] as const).map((option) => <button key={option} type="button" aria-pressed={exam === option} onClick={() => { setExam(option); setShown(pageSize); }}>{option === "all" ? t.all : t.exams[option]}</button>)}
        </div>
        <p className="reviews-no-match" role="status">{matching.length === 0 ? t.noMatch : ""}</p>
        {matching.length > 0 && <ul className="reviews-grid">
          {matching.slice(0, shown).map((review, index) => <li key={`${review.publishedOn}-${index}-${review.message.slice(0, 24)}`}><ReviewCard review={review} /></li>)}
        </ul>}
        {matching.length > shown && <button className="reviews-more" type="button" onClick={() => setShown(shown + pageSize)}>{t.more}</button>}
      </> : failed ? <p className="reviews-empty">{t.loadFailed}</p> : <div className="reviews-empty">
        <h3>{t.emptyTitle}</h3><p>{t.emptyBody}</p>
        <Link className="reviews-more" href={writeReview}>{t.emptyAction}</Link>
      </div>}
    </section>
  </main>;
}
