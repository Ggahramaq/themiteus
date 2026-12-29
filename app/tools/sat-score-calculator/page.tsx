import { authMayBeAvailable } from "../../lib/supabase/local-mode";
import { Translate } from "../../i18n/language";
import SiteHeader from "../../site-header";
import SatScoreCalculator from "./sat-score-calculator";
import DataScopeBoundary from "../../lib/sync/scope-boundary";
import "./sat-score-calculator.css";

export default function SatScoreCalculatorPage() {
  const localTest = authMayBeAvailable();
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <DataScopeBoundary localTestPossible={localTest}><SatScoreCalculator /></DataScopeBoundary>
  </>;
}
