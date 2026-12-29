import { authMayBeAvailable } from "../../lib/supabase/local-mode";
import { Translate } from "../../i18n/language";
import SiteHeader from "../../site-header";
import Tester from "./practice";
import DataScopeBoundary from "../../lib/sync/scope-boundary";
import "./tester.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Questions by Topics | Themiteus Prep",
  description: "Practice exam questions organized by topic to strengthen your understanding.",
  openGraph: { title: "Questions by Topics | Themiteus Prep", description: "Practice exam questions organized by topic to strengthen your understanding." },
  twitter: { card: "summary", title: "Questions by Topics | Themiteus Prep", description: "Practice exam questions organized by topic to strengthen your understanding." },
};

export default function MarkSchemeTesterPage() {
  const localTest = authMayBeAvailable();
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <DataScopeBoundary localTestPossible={localTest}><Tester /></DataScopeBoundary>
  </>;
}
