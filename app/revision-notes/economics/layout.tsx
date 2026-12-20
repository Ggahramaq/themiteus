import SiteHeader from "../../site-header";
import ReaderShell from "./reader-shell";
import "./reader.css";
import "../physics/physics.css";
import "./notes.css";
import { Translate } from "../../i18n/language";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main"><Translate text="Skip to content" /></a><SiteHeader /><ReaderShell>{children}</ReaderShell></>;
}
