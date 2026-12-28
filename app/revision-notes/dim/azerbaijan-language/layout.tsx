import SiteHeader from "../../../site-header";
import { Translate } from "../../../i18n/language";
import ReaderShell from "../../economics/reader-shell";
import "../../economics/reader.css";
import "./notes.css";
import "../../physics/physics.css";
import "../../biology/biology.css";
import { basePath, topics } from "./data";
import russianNotes from "./notes.ru.json";
import azerbaijaniNotes from "./notes.full-az.json";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="Azerbaijani Language" subjectBasePath={basePath} subjectTopics={topics} englishDownloadAllHref="/dim-azerbaijan-language-en-2027-pdfs/full-subject.pdf" russianSubjectTopics={russianNotes.map(({number,title,slug})=>({number,title,slug}))} azerbaijaniSubjectTopics={azerbaijaniNotes.map(({number,title,slug})=>({number,title,slug}))} azerbaijaniDownloadAllHref="/revision-notes-complete/dim-azerbaijan-language-az.pdf" russianDownloadAllHref="/revision-notes-complete/dim-azerbaijan-language-ru.pdf" qualification="DIM Year 9 Revision Notes">{children}</ReaderShell></>;
}
