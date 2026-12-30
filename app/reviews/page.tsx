import type { Metadata } from "next";
import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import { feedbackConfig } from "../lib/feedback";
import ReviewsContent from "./reviews-content";
import "../educator-testimonials.css";
import "../community/community.css";

export const metadata: Metadata = {
  title: "Reviews | Themiteus Prep",
  description: "Read what students and teachers say about Themiteus Prep, or share your own experience.",
};

export default function ReviewsPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <ReviewsContent reviewAvailable={feedbackConfig(process.env) !== null} />
  </>;
}
