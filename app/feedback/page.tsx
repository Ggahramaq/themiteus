import type { Metadata } from "next";
import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import FeedbackPageContent from "./feedback-page-content";
import "../community/community.css";
import "./feedback.css";
export const metadata: Metadata = { title: "Feedback | Themiteus Prep", description: "Share an idea or report an issue with Themiteus Prep." };
export default function FeedbackPage() { return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><FeedbackPageContent /></>; }
