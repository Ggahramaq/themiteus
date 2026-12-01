import { Translate } from "../i18n/language";
import SiteHeader from "../site-header";
import AboutContent from "./about-content";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseAboutMarkdown } from "./about-markdown";
import "./about.css";

export default function AboutUsPage() {
  const content = {
    en: parseAboutMarkdown(readFileSync(join(process.cwd(), "content/about-us.md"), "utf8")),
    ru: parseAboutMarkdown(readFileSync(join(process.cwd(), "content/about-us.ru.md"), "utf8")),
    az: parseAboutMarkdown(readFileSync(join(process.cwd(), "content/about-us.az.md"), "utf8")),
  };
  return <>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <AboutContent content={content} />
  </>;
}
