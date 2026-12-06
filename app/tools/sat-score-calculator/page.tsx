import { Translate } from "../../i18n/language";
import SiteHeader from "../../site-header";
import SatScoreCalculator from "./sat-score-calculator";
import "./sat-score-calculator.css";

export default function SatScoreCalculatorPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <SatScoreCalculator />
  </>;
}
