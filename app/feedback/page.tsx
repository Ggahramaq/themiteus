import type { Metadata } from "next";
import { Suspense } from "react";
import { Translate } from "../i18n/language";
import { feedbackConfig } from "../lib/feedback";
import SiteHeader from "../site-header";
import FeedbackContent from "./feedback-content";
import FeedbackForm from "./feedback-form";
import "../community/community.css";

export const metadata: Metadata = {
  title: "Feedback | Themiteus Prep",
  description: "Share an idea, report a problem or write a review of Themiteus Prep.",
};

export default function FeedbackPage() {
  // Read when the page is built: redeploy after changing the email settings.
  const available = feedbackConfig(process.env) !== null;
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <FeedbackContent available={available}>
      <Suspense fallback={<div className="community-section community-card feedback-loading" aria-busy="true" />}><FeedbackForm /></Suspense>
    </FeedbackContent>
  </>;
}
