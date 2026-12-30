"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Bug, Lightbulb, Star } from "lucide-react";
import { useLanguage } from "../i18n/language";
import { feedbackErrors, feedbackLimits, feedbackTypes, type Feedback, type FeedbackField, type FeedbackType } from "../lib/feedback";
import { feedbackCopy } from "./feedback-copy";

const icons = { idea: Lightbulb, problem: Bug, review: Star };
const empty = { message: "", name: "", email: "", publish: false };

export default function FeedbackForm({ reviewOnly = false }: { reviewOnly?: boolean }) {
  const { language } = useLanguage();
  const t = feedbackCopy[language];
  const useSearchParamsValue = useSearchParams().get("type");
  const requested = reviewOnly ? "review" : useSearchParamsValue;
  const [value, setValue] = useState<Feedback>({ type: feedbackTypes.includes(requested as FeedbackType) ? requested as FeedbackType : "idea", ...empty });
  const [errors, setErrors] = useState<FeedbackField[]>([]);
  const [status, setStatus] = useState<"ready" | "sending" | "failed" | "sent">("ready");
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => { if (status === "sent") doneRef.current?.focus(); }, [status]);

  function change(changes: Partial<Feedback>) {
    const next = { ...value, ...changes };
    setValue(next);
    // Clear a problem once it is fixed, without raising new ones while typing.
    setErrors((current) => current.filter((field) => feedbackErrors(next).includes(field)));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const found = feedbackErrors(value);
    setErrors(found);
    if (found.length) { form.querySelector<HTMLElement>(`[name="${found[0]}"]`)?.focus(); return; }
    setStatus("sending");
    try {
      const response = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...value, website: new FormData(form).get("website") }) });
      setStatus(response.ok ? "sent" : "failed");
    } catch { setStatus("failed"); }
  }

  if (status === "sent") return <section className="community-section community-card feedback-done">
    <h2 ref={doneRef} tabIndex={-1}>{t.doneTitle}</h2><p>{t.doneBody}</p>
    <button className="community-button" type="button" onClick={() => { setValue({ type: value.type, ...empty }); setStatus("ready"); }}>{t.again}</button>
  </section>;

  const invalid = (field: FeedbackField) => errors.includes(field);
  const error = (field: FeedbackField) => <p className="feedback-error" id={`feedback-${field}-error`} aria-live="polite">{invalid(field) ? t.errors[field] : ""}</p>;
  const review = value.type === "review";
  return <form className="community-section community-card feedback-form" onSubmit={submit} noValidate>
    {!reviewOnly && <fieldset><legend>{t.type}</legend><div className="feedback-types">
      {feedbackTypes.map((type) => { const Icon = icons[type]; return <label className="feedback-type" key={type}><input type="radio" name="type" value={type} checked={value.type === type} onChange={() => change({ type })} /><Icon size={18} aria-hidden="true" />{t.types[type]}</label>; })}
    </div></fieldset>}
    <div className="feedback-field"><label htmlFor="feedback-message">{t.message}</label>
      <textarea id="feedback-message" name="message" rows={6} maxLength={feedbackLimits.message} required value={value.message} aria-invalid={invalid("message")} aria-describedby="feedback-message-error" onChange={(event) => change({ message: event.target.value })} />{error("message")}</div>
    <div className="feedback-row">
      <div className="feedback-field"><label htmlFor="feedback-name">{t.name} {!(review && value.publish) && <span>{t.optional}</span>}</label>
        <input id="feedback-name" name="name" autoComplete="name" maxLength={feedbackLimits.name} value={value.name} aria-invalid={invalid("name")} aria-describedby="feedback-name-error" onChange={(event) => change({ name: event.target.value })} />{error("name")}</div>
      <div className="feedback-field"><label htmlFor="feedback-email">{t.email} <span>{t.optional}</span></label>
        <input id="feedback-email" name="email" type="email" autoComplete="email" maxLength={feedbackLimits.email} value={value.email} aria-invalid={invalid("email")} aria-describedby="feedback-email-hint feedback-email-error" onChange={(event) => change({ email: event.target.value })} />
        <p className="feedback-note" id="feedback-email-hint">{t.emailHint}</p>{error("email")}</div>
    </div>
    {review && <label className="feedback-consent"><input type="checkbox" checked={value.publish} onChange={(event) => change({ publish: event.target.checked })} />{t.publish}</label>}
    <div className="feedback-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <p className="feedback-note">{t.privacy} <Link className="community-link" href="/privacy">{t.privacyLink}</Link></p>
    <p className="feedback-error" role="alert">{status === "failed" ? t.failed : ""}</p>
    <button className="community-button" type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button>
  </form>;
}

