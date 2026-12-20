import SiteHeader from "../../../site-header";
import { Translate } from "../../../i18n/language";
import ReaderShell from "../../economics/reader-shell";
import "../../economics/reader.css";
import "../azerbaijan-language/notes.css";
import "./notes.css";
import "../../physics/physics.css";
import { basePath, topics } from "./data";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="Mathematics" subjectBasePath={basePath} subjectTopics={topics} qualification="DIM Year 9 Revision Notes" translateTopicTitles>{children}</ReaderShell></>;
}
