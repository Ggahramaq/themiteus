import SiteHeader from "../../../site-header";
import { Translate } from "../../../i18n/language";
import ReaderShell from "../../economics/reader-shell";
import "../../economics/reader.css";
import "../azerbaijan-language/notes.css";
import "../../physics/physics.css";
import "../../biology/biology.css";
import { basePath, topics } from "./data";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="French" subjectBasePath={basePath} subjectTopics={topics} englishDownloadAllHref="/dim-french-en-2027-pdfs/full-subject.pdf" qualification="DIM Year 9 Revision Notes" russianDownloadAllHref="/revision-notes-complete/dim-french-ru.pdf" azerbaijaniDownloadAllHref="/revision-notes-complete/dim-french-az.pdf" russianSubjectTopics={[{ slug: "morphology", number: 1, title: "Français" }]} azerbaijaniSubjectTopics={[{ slug: "morphology", number: 1, title: "Fransız dili - 13 mövzu" }]}>{children}</ReaderShell></>;
}
