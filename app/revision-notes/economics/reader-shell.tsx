"use client";

import { Translate } from "../../i18n/language";
import { useLanguage } from "../../i18n/language";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, Search, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { basePath, topics } from "./data";

type ReaderTopic = { slug: string; title: string; number: number; displayNumber?: string; searchTerms?: string[] };

export default function ReaderShell({ children, subject = "Economics", subjectBasePath = basePath, subjectTopics = topics, qualification = "IGCSE Revision Notes", translateTopicTitles = false }: { children: React.ReactNode; subject?: string; subjectBasePath?: string; subjectTopics?: ReaderTopic[]; qualification?: string; translateTopicTitles?: boolean }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const matches = subjectTopics.filter((item) => [item.title, ...(translateTopicTitles ? [t(item.title)] : []), ...(item.searchTerms ?? [])].some((term) => term.toLowerCase().includes(query.trim().toLowerCase())));
  useEffect(() => {
    if (!mobileOpen) return;
    function handleKey(event: KeyboardEvent) { if (event.key === "Escape") { setMobileOpen(false); toggleRef.current?.focus(); } }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);
  return <div className={`economics-layout${collapsed ? " is-collapsed" : ""}${mobileOpen ? " is-drawer-open" : ""}`}>
    <button ref={toggleRef} className="economics-mobile-toggle" type="button" aria-expanded={mobileOpen} aria-controls="economics-sidebar" onClick={() => setMobileOpen(true)}><PanelLeftOpen size={18} aria-hidden="true" /> <Translate text={"Browse topics"} /></button>
    {mobileOpen && <button className="economics-scrim" type="button" aria-label={t("Close topic navigation")} onClick={() => setMobileOpen(false)} />}
    <aside id="economics-sidebar" className="economics-sidebar" aria-label={`${t(subject)} · ${t("Revision Notes")}`}>
      <div className="economics-side-top"><div><p>{t(subject)}</p><span><Translate text={qualification} /></span></div><button className="economics-collapse" type="button" aria-label={t("Collapse topic navigation")} onClick={() => setCollapsed(true)}><PanelLeftClose size={19} /></button><button className="economics-close" type="button" aria-label={t("Close topic navigation")} onClick={() => { setMobileOpen(false); toggleRef.current?.focus(); }}><X size={20} /></button></div>
      <label className="economics-search"><Search size={17} aria-hidden="true" /><span className="sr-only">{t("Search topics")} · {t(subject)}</span><input value={query} onChange={(event) => { setQuery(event.target.value); setExpanded(true); }} type="search" placeholder={t("Search topics")} /></label>
      <button className="economics-list-toggle" type="button" aria-expanded={expanded} aria-controls="economics-topics" onClick={() => setExpanded(!expanded)}><span><Translate text={"All topics"} />{" "}<small>{subjectTopics.length}</small></span><ChevronDown size={16} className={expanded ? "expanded" : ""} aria-hidden="true" /></button>
      {expanded && <nav id="economics-topics" className="economics-topic-list" aria-label={t("Topics")}>{matches.length ? matches.map((item) => <Link prefetch={false} key={item.slug} href={`${subjectBasePath}/${item.slug}`} aria-current={pathname === `${subjectBasePath}/${item.slug}` ? "page" : undefined} onClick={() => setMobileOpen(false)}><span className="economics-topic-number">{item.displayNumber ?? String(item.number).padStart(2, "0")}</span><span>{translateTopicTitles ? t(item.title) : item.title}</span></Link>) : <p className="economics-no-results"><Translate text={"No topics found. Try another search."} /></p>}</nav>}
    </aside>
    {collapsed && <button className="economics-expand" type="button" aria-label={t("Expand topic navigation")} onClick={() => setCollapsed(false)}><PanelLeftOpen size={19} /><span><Translate text={"Topics"} /></span></button>}
    {children}
  </div>;
}
