import SiteHeader from "../../site-header";
import ReaderShell from "./reader-shell";
import "./reader.css";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><a className="skip-link" href="#main">Skip to content</a><SiteHeader /><ReaderShell>{children}</ReaderShell></>;
}
