import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import { getPublishedReviews } from "../lib/review-database";
import ReviewsContent from "./reviews-content";
import "../community/community.css";
import "./reviews.css";

export const metadata: Metadata = {
  title: "Reviews | Themiteus Prep",
  description: "Read what students, teachers and parents say about Themiteus Prep, or share your own experience.",
};

async function PublishedReviews() {
  await connection();
  const { reviews, failed } = await getPublishedReviews();
  return <ReviewsContent reviews={reviews} failed={failed} />;
}

export default function ReviewsPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <Suspense fallback={null}><PublishedReviews /></Suspense>
  </>;
}
