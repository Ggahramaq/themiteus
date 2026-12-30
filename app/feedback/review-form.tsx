"use client";

import Link from "next/link";
import { ChevronDown, Star } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "../i18n/language";
import { parseReview, reviewErrors, reviewExams, reviewLimits, reviewRoles, textLength, type PublicReview, type ReviewDraft, type ReviewExam, type ReviewField, type ReviewRole } from "../lib/reviews";
import ReviewCard from "../reviews/review-card";
import { reviewsCopy } from "../reviews/reviews-copy";
import { feedbackPageCopy } from "./feedback-page-copy";
import { reviewFormCopy } from "./review-form-copy";

const emptyDraft: ReviewDraft = { rating: null, name: "", role: "", exam: "", message: "", consent: false };

export default function ReviewForm({ accepting }: { accepting: boolean }) {
  const { language } = useLanguage();
  const t = reviewFormCopy[language];
  const { roles, exams } = reviewsCopy[language];
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [draft, setDraft] = useState(emptyDraft);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<ReviewField[]>([]);
  const [hovered, setHovered] = useState<number | null>(null);
  const [preview, setPreview] = useState<PublicReview | null>(null);
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "failed" | "limited" | "unavailable">("ready");
  const step = status === "sent" ? "sent" : preview ? "preview" : "edit";

  // Each step replaces the last one, so move focus to the new heading, but not on page load.
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current !== step) headingRef.current?.focus();
    lastStep.current = step;
  }, [step]);

  function change(changes: Partial<ReviewDraft>) {
    const next = { ...draft, ...changes };
    setDraft(next);
    // Clear a problem once it is fixed, without raising new ones while typing.
    setErrors((current) => current.filter((field) => reviewErrors(next).includes(field)));
  }

  function showPreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = reviewErrors(draft);
    setErrors(found);
    if (found.length) { event.currentTarget.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus(); return; }
    // The same parser as the server, so the preview shows exactly what would be saved.
    const review = parseReview({ ...draft, website: "" });
    if (review) { setStatus("ready"); setPreview({ ...review, publishedOn: new Date().toISOString().slice(0, 10) }); }
  }

  async function submit() {
    if (status === "sending" || !accepting) return;
    setStatus("sending");
    try {
      const response = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...draft, website: trap }) });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.status === "saved") { setDraft(emptyDraft); setPreview(null); setStatus("sent"); }
      else setStatus(response.status === 429 ? "limited" : response.status === 503 ? "unavailable" : "failed");
    } catch { setStatus("failed"); }
  }

  if (step === "sent") return <div className="review-step">
    <h2 ref={headingRef} tabIndex={-1}>{t.doneTitle}</h2><p>{t.done}</p>
    <div className="review-actions"><button className="feedback-secondary" type="button" onClick={() => setStatus("ready")}>{t.another}</button><Link className="community-button" href="/reviews">{feedbackPageCopy[language].explore}</Link></div>
  </div>;

  if (preview) return <div className="review-step">
    <h2 ref={headingRef} tabIndex={-1}>{t.previewTitle}</h2><p>{t.previewIntro}</p>
    <div className="review-preview"><ReviewCard review={preview} /></div>
    {!accepting && <p className="review-closed">{t.closed}</p>}
    <p className="feedback-error" role="alert">{status === "failed" || status === "limited" || status === "unavailable" ? t[status] : ""}</p>
    <div className="review-actions">
      <button className="feedback-secondary" type="button" disabled={status === "sending"} onClick={() => { setPreview(null); setStatus("ready"); }}>{t.edit}</button>
      <button className="community-button" type="button" disabled={!accepting} aria-disabled={status === "sending" || undefined} onClick={submit}>{status === "sending" ? t.sending : t.submit}</button>
    </div>
  </div>;

  const describe = (field: ReviewField, extra = "") => ({ "aria-invalid": errors.includes(field) || undefined, "aria-describedby": `${extra}review-${field}-error` });
  const error = (field: ReviewField) => <p className="feedback-error" id={`review-${field}-error`} aria-live="polite">{errors.includes(field) ? t.errors[field] : ""}</p>;
  const rated = hovered ?? draft.rating;

  return <form className="feedback-form feedback-new-form" onSubmit={showPreview} noValidate>
    <div><h2 ref={headingRef} tabIndex={-1}>{t.title}</h2><p>{t.intro}</p></div>
    {!accepting && <p className="review-closed">{t.closed}</p>}

    <fieldset className="feedback-rating" aria-describedby="review-rating-error">
      <legend>{t.rating}</legend>
      <div onMouseLeave={() => setHovered(null)}>{t.stars.map((label, index) => <label key={label} className={rated !== null && index < rated ? "is-filled" : undefined} onMouseEnter={() => setHovered(index + 1)}>
        <input type="radio" name="rating" value={index + 1} checked={draft.rating === index + 1} onChange={() => change({ rating: index + 1 })} />
        <Star size={30} aria-hidden="true" /><span className="feedback-rating-label">{label}, {t.ratings[index]}</span>
      </label>)}</div>
      <p className="feedback-rating-value" aria-hidden="true">{rated === null ? t.selectRating : t.ratings[rated - 1]}</p>
      {error("rating")}
    </fieldset>

    <div className="feedback-field"><label htmlFor="review-name">{t.name} <span>({t.optional})</span></label>
      <input id="review-name" name="name" autoComplete="off" maxLength={reviewLimits.name} placeholder={t.namePlaceholder} value={draft.name} {...describe("name", "review-name-hint ")} onChange={(event) => change({ name: event.target.value })} />
      <p className="feedback-note" id="review-name-hint">{t.nameHint}</p>{error("name")}</div>

    <div className="feedback-row">
      <div className="feedback-field"><label htmlFor="review-role">{t.role}</label><div className="feedback-select">
        <select id="review-role" name="role" required value={draft.role} {...describe("role")} onChange={(event) => change({ role: event.target.value as ReviewRole })}><option value="" disabled>{t.rolePlaceholder}</option>{reviewRoles.map((role) => <option key={role} value={role}>{roles[role]}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>{error("role")}</div>
      <div className="feedback-field"><label htmlFor="review-exam">{t.exam}</label><div className="feedback-select">
        <select id="review-exam" name="exam" required value={draft.exam} {...describe("exam")} onChange={(event) => change({ exam: event.target.value as ReviewExam })}><option value="" disabled>{t.examPlaceholder}</option>{reviewExams.map((exam) => <option key={exam} value={exam}>{exams[exam]}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>{error("exam")}</div>
    </div>

    <div className="feedback-field"><label htmlFor="review-message">{t.message}</label>
      <textarea id="review-message" name="message" rows={6} required maxLength={reviewLimits.message} placeholder={t.placeholder} value={draft.message} {...describe("message", "review-message-count ")} onChange={(event) => change({ message: event.target.value })} />
      <span className="feedback-counter" id="review-message-count">{textLength(draft.message)} / {reviewLimits.message} {t.counter}</span>{error("message")}</div>

    <div><label className="feedback-consent"><input type="checkbox" name="consent" required checked={draft.consent} {...describe("consent")} onChange={(event) => change({ consent: event.target.checked })} /><span>{t.consent}</span></label>{error("consent")}</div>
    <div className="feedback-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(event) => setTrap(event.target.value)} /></label></div>
    <button className="community-button" type="submit">{t.preview}</button>
    <p className="feedback-privacy">{t.moderation} <Link className="community-link" href="/privacy">{t.privacyLink}</Link></p>
  </form>;
}
