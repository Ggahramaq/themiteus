import SiteHeader from "../../site-header";
import ReaderShell from "./reader-shell";
import "./reader.css";
import "../physics/physics.css";
import "./notes.css";
import { Translate } from "../../i18n/language";
import azNotes from "./notes.az.json";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell translateTopicTitles azerbaijaniSubjectTopics={azNotes.map(({number,title,slug})=>({number,title,slug}))} azerbaijaniDownloadAllHref="/revision-notes-complete/economics-az.pdf" russianDownloadAllHref="/revision-notes-complete/economics-ru.pdf">{children}</ReaderShell></>;
}
