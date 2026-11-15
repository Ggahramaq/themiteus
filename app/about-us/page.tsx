import SiteHeader from "../site-header";

export default function AboutUsPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <SiteHeader />
    <main id="main" className="resource-page shell">
      <p className="section-label">Themiteus prep</p>
      <h1>About Us</h1>
    </main>
  </>;
}
