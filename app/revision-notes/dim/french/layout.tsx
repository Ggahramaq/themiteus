import SiteHeader from "../../../site-header";
import { Translate } from "../../../i18n/language";
import ReaderShell from "../../economics/reader-shell";
import "../../economics/reader.css";
import "../azerbaijan-language/notes.css";
import { basePath, topics } from "./data";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="French" subjectBasePath={basePath} subjectTopics={topics} qualification="DIM Year 9 Revision Notes" translateTopicTitles russianDownloadAllHref="/revision-notes-complete/dim-french-ru.pdf" azerbaijaniDownloadAllHref="/revision-notes-complete/dim-french-az.pdf" azerbaijaniSubjectTopics={[{ slug: "morphology", number: 1, title: "Fransız dili - 13 mövzu" }]}>{children}</ReaderShell></>;
}
