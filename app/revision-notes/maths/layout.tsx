import SiteHeader from "../../site-header";
import ReaderShell from "../economics/reader-shell";
import { Translate } from "../../i18n/language";
import { basePath, topics } from "./data";
import "../economics/reader.css";
import "../physics/physics.css";
import "../biology/biology.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell subject="Maths: Extended" subjectBasePath={basePath} subjectTopics={topics}>{children}</ReaderShell></>;
}
