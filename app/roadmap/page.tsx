import type { Metadata } from "next";
import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import RoadmapContent from "./roadmap-content";
import "../community/community.css";

export const metadata: Metadata = {
  title: "Roadmap | Themiteus Prep",
  description: "See what is live on Themiteus Prep, what we are working on and what we plan to build next.",
};

export default function RoadmapPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <RoadmapContent />
  </>;
}
