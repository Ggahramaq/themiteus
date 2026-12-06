import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import SupportContent from "./support-content";
import "./support.css";

export default function SupportPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <SupportContent />
  </>;
}
