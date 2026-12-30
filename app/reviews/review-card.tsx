"use client";

import { Star } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../i18n/language";
import type { PublicReview } from "../lib/reviews";
import { reviewDate, reviewExcerpt, reviewsCopy } from "./reviews-copy";
import "./review-card.css";

/** The one presentation of a review, used on /reviews and for the author's preview. */
export default function ReviewCard({ review }: { review: PublicReview }) {
  const { language } = useLanguage();
  const t = reviewsCopy[language];
  const [expanded, setExpanded] = useState(false);
  const name = review.name || t.anonymous;
  const excerpt = reviewExcerpt(review.message);
  const role = review.role === "other" ? t.otherRole : t.roles[review.role];
  const exam = review.exam === "other" ? t.otherExam : t.exams[review.exam];

  return <article className="review-card">
    <div className="review-card-stars" role="img" aria-label={t.rated[review.rating - 1]}>{[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} className={star <= review.rating ? "is-filled" : undefined} aria-hidden="true" />)}</div>
    <div className="review-card-text">
      <p dir="auto">{excerpt && !expanded ? excerpt : review.message}</p>
      {excerpt && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? t.readLess : t.readMore}</button>}
    </div>
    <div className="review-card-person">
      <span className="review-card-avatar" aria-hidden="true">{Array.from(name)[0].toLocaleUpperCase(language)}</span>
      <div><p className="review-card-name" dir="auto">{name}</p><p className="review-card-detail">{role}, {exam}</p><time className="review-card-detail" dateTime={review.publishedOn}>{reviewDate(review.publishedOn, language)}</time></div>
    </div>
  </article>;
}
