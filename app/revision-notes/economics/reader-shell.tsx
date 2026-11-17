"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftClose, PanelLeftOpen, Search, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { basePath, topics } from "./data";

export default function ReaderShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [query, setQuery] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const matches = topics.filter((item) => item.title.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    if (!mobileOpen) return;
    function handleKey(event: KeyboardEvent) { if (event.key === "Escape") { setMobileOpen(false); toggleRef.current?.focus(); } }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [mobileOpen]);
  return <div className={`economics-layout${collapsed ? " is-collapsed" : ""}${mobileOpen ? " is-drawer-open" : ""}`}>
    <button ref={toggleRef} className="economics-mobile-toggle" type="button" aria-expanded={mobileOpen} aria-controls="economics-sidebar" onClick={() => setMobileOpen(true)}><PanelLeftOpen size={18} aria-hidden="true" /> Browse topics</button>
    {mobileOpen && <button className="economics-scrim" type="button" aria-label="Close topic navigation" onClick={() => setMobileOpen(false)} />}
    <aside id="economics-sidebar" className="economics-sidebar" aria-label="Economics revision notes">
      <div className="economics-side-top"><div><p>Economics</p><span>IGCSE Revision Notes</span></div><button className="economics-collapse" type="button" aria-label="Collapse topic navigation" onClick={() => setCollapsed(true)}><PanelLeftClose size={19} /></button><button className="economics-close" type="button" aria-label="Close topic navigation" onClick={() => { setMobileOpen(false); toggleRef.current?.focus(); }}><X size={20} /></button></div>
      <label className="economics-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search Economics topics</span><input value={query} onChange={(event) => { setQuery(event.target.value); setExpanded(true); }} type="search" placeholder="Search topics" /></label>
      <button className="economics-list-toggle" type="button" aria-expanded={expanded} aria-controls="economics-topics" onClick={() => setExpanded(!expanded)}><span>All topics <small>{topics.length}</small></span><ChevronDown size={16} className={expanded ? "expanded" : ""} aria-hidden="true" /></button>
      {expanded && <nav id="economics-topics" className="economics-topic-list" aria-label="Topics">{matches.length ? matches.map((item) => <Link prefetch={false} key={item.slug} href={`${basePath}/${item.slug}`} aria-current={pathname === `${basePath}/${item.slug}` ? "page" : undefined} onClick={() => setMobileOpen(false)}><span className="economics-topic-number">{String(item.number).padStart(2, "0")}</span><span>{item.title}</span></Link>) : <p className="economics-no-results">No topics found. Try another search.</p>}</nav>}
    </aside>
    {collapsed && <button className="economics-expand" type="button" aria-label="Expand topic navigation" onClick={() => setCollapsed(false)}><PanelLeftOpen size={19} /><span>Topics</span></button>}
    {children}
  </div>;
}
