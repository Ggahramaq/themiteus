import SiteHeader from "../../site-header";
import ReaderShell from "../economics/reader-shell";
import { basePath, topics } from "./data";
import azNotes from "./notes.az.json";
import "../economics/reader.css";
import "../physics/physics.css";
import "./computer-science.css";
import { Translate } from "../../i18n/language";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="Computer Science" subjectBasePath={basePath} subjectTopics={topics} translateTopicTitles azerbaijaniSubjectTopics={azNotes.map(({number,title,slug})=>({number,title,slug}))} azerbaijaniDownloadAllHref="/revision-notes-complete/computer-science-az.pdf" russianDownloadAllHref="/revision-notes-complete/computer-science-ru.pdf">{children}</ReaderShell></>;
}
