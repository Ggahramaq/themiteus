import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";

export default function SupportPage() {
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <main id="main" className="resource-page shell">
      <h1><Translate text={"Support"} /></h1>
    </main>
  </>;
}
