import SiteHeader from "../../site-header";
import ReaderShell from "../economics/reader-shell";
import { Translate } from "../../i18n/language";
import { basePath, topics } from "./data";
import azNotes from "./notes.az.json";
import "../economics/reader.css";
import "../physics/physics.css";
import "../biology/biology.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="Chemistry" subjectBasePath={basePath} subjectTopics={topics} translateTopicTitles azerbaijaniSubjectTopics={azNotes.map(({number,title,slug})=>({number,title,slug}))} azerbaijaniDownloadAllHref="/revision-notes-complete/chemistry-az.pdf" russianDownloadAllHref="/revision-notes-complete/chemistry-ru.pdf">{children}</ReaderShell></>;
}
