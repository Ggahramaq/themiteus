import { authMayBeAvailable } from "../../lib/supabase/local-mode";
import { Translate } from "../../i18n/language";
import SiteHeader from "../../site-header";
import Tester from "./tester";
import DataScopeBoundary from "../../lib/sync/scope-boundary";
import "./tester.css";

export default function MarkSchemeTesterPage() {
  const localTest = authMayBeAvailable();
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <DataScopeBoundary localTestPossible={localTest}><Tester /></DataScopeBoundary>
  </>;
}
