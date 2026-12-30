"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useLanguage } from "../i18n/language";
import { categories, feedbackMessageLimit, type Category } from "../lib/feedback-submission";
import { feedbackPageCopy } from "./feedback-page-copy";

// Reviews have their own form, endpoint and moderation.
const privateCategories = categories.filter((category) => category !== "review");

export default function PrivateFeedbackForm() {
  const { language } = useLanguage();
  const t = feedbackPageCopy[language];
  const [category, setCategory] = useState<Category>("idea");
  const [pageTopic, setPageTopic] = useState("");
  const [message, setMessage] = useState("");
  const limit = feedbackMessageLimit(category);
  const [status, setStatus] = useState<"ready" | "sending" | "sent" | "invalid" | "limited" | "unavailable" | "failed">("ready");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (message.trim().length < 10 || message.length > limit) { setStatus("invalid"); return; }
    setStatus("sending");
    try {
      const trap = new FormData(event.currentTarget).get("website");
      const response = await fetch("/api/feedback", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ category, pageTopic, message, website: typeof trap === "string" ? trap : "" }) });
      const result = await response.json().catch(() => null);
      setStatus(response.ok && result?.status === "saved" ? "sent" : response.status === 429 ? "limited" : response.status === 503 ? "unavailable" : "failed");
    } catch { setStatus("failed"); }
  }
  return status === "sent" ? <div role="status"><h2 id="feedback-title">{t.doneTitle}</h2><p>{t.done}</p><button className="community-button" type="button" onClick={() => { setMessage(""); setPageTopic(""); setStatus("ready"); }}>{t.again}</button></div> : <form className="feedback-form feedback-new-form" onSubmit={submit} noValidate><h2 id="feedback-title">{t.title}</h2>
      <div className="feedback-field"><label htmlFor="feedback-category">{t.category}</label><div className="feedback-select"><select id="feedback-category" value={category} onChange={e => { setCategory(e.target.value as Category); setStatus("ready"); }}>{privateCategories.map(type => <option key={type} value={type}>{t.types[type]}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div></div>
      <div className="feedback-field"><label htmlFor="feedback-page">{t.page} <span>({t.optional})</span></label><input id="feedback-page" maxLength={200} placeholder={t.pagePlaceholder} value={pageTopic} onChange={e => setPageTopic(e.target.value)} /></div>
      <div className="feedback-field"><label htmlFor="feedback-text">{t.message}</label><textarea id="feedback-text" required maxLength={limit} rows={7} placeholder={t.placeholder} value={message} aria-invalid={status === "invalid" && (message.trim().length < 10 || message.length > limit)} aria-describedby="feedback-count feedback-status" onChange={e => { setMessage(e.target.value); if (status === "invalid") setStatus("ready"); }} /><span className="feedback-counter" id="feedback-count">{message.length} / {limit} {t.counter}</span></div>
      <div className="feedback-trap" aria-hidden="true"><label htmlFor="feedback-website">Website</label><input id="feedback-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <p className="feedback-error" id="feedback-status" role="alert">{status === "invalid" ? t.invalid : status === "limited" ? t.limited : status === "unavailable" ? t.unavailable : status === "failed" ? t.failed : ""}</p>
      <button className="community-button" type="submit" disabled={status === "sending"}>{status === "sending" ? t.sending : t.send}</button><p className="feedback-privacy">{t.privacy} <Link className="community-link" href="/privacy">{t.privacyLink}</Link></p>
    </form>;
}
