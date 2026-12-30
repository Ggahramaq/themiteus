import type { Metadata } from "next";
import { Suspense } from "react";
import { Translate } from "../i18n/language";
import { reviewSubmissions } from "../lib/review-handler";
import SiteHeader from "../site-header";
import FeedbackPageContent from "./feedback-page-content";
import "../community/community.css";
import "./feedback.css";
export const metadata: Metadata = { title: "Feedback | Themiteus Prep", description: "Share an idea, report an issue or write a review of Themiteus Prep." };
type FeedbackSearchParams = Promise<Record<string, string | string[] | undefined>>;

// Reading the address on the server sends the chosen form in the HTML instead of an empty page.
async function FeedbackForRequest({ searchParams }: { searchParams: FeedbackSearchParams }) {
  await searchParams;
  return <FeedbackPageContent reviewsOpen={reviewSubmissions(process.env) !== null} />;
}

export default function FeedbackPage({ searchParams }: { searchParams: FeedbackSearchParams }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><Suspense fallback={null}><FeedbackForRequest searchParams={searchParams} /></Suspense></>;
}
