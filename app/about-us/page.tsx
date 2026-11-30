import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import AboutContent from "./about-content";
import "./about.css";

export default function AboutUsPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <AboutContent />
  </>;
}
