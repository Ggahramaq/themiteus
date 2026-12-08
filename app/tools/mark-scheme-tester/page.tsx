import { Translate } from "../../i18n/language";
import SiteHeader from "../../site-header";
import Tester from "./tester";
import "./tester.css";

export default function MarkSchemeTesterPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text="Skip to content" /></a>
    <SiteHeader />
    <Tester />
  </>;
}
