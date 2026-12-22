"use client";

import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { useMemo, useState } from "react";
import SiteHeader from "../site-header";
import { useLanguage } from "../i18n/language";
import { paperSubjects, papers, type Paper, type PaperSubject, type PaperSession } from "./paper-data";
import { paperNumber } from "./paper-number";
import { archiveTranslations } from "./translations";
import "./papers.css";

const sessionLabels: Record<PaperSession, string> = { march: "February / March", june: "May / June", november: "October / November", specimen: "Specimen papers" };
const typeLabels: Record<Paper["type"], string> = { qp: "Question paper", ms: "Mark scheme", er: "Examiner report", gt: "Grade thresholds", specimen: "Specimen paper", ci: "Confidential instructions", insert: "Insert", other: "Other documents" };
const rank: Record<PaperSession, number> = { november: 0, june: 1, march: 2, specimen: 3 };
const blank = { year: "", session: "", code: "", paper: "", variant: "", type: "", query: "", sort: "newest" };

export default function PaperArchive({ subject }: { subject: PaperSubject }) {
  const { language, t: baseTranslate } = useLanguage();
  const t = (s: string) => archiveTranslations[language]?.[s] ?? baseTranslate(s);
  const [filters, setFilters] = useState(blank);
  const data = useMemo(() => papers.filter(p => p.subject === subject), [subject]);
  const unique = (values: (string | number | null)[]) => Array.from(new Set(values.filter((v): v is string | number => v !== null))).sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
  const shown = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return data.filter(p => (!filters.year || String(p.year) === filters.year) && (!filters.session || p.session === filters.session) && (!filters.code || p.code === filters.code) && (!filters.paper || String(p.paper) === filters.paper) && (!filters.variant || String(p.variant) === filters.variant) && (!filters.type || p.type === filters.type || (filters.type === "specimen" && p.session === "specimen")) && (!q || [p.filename, p.code, p.year, p.paper, p.variant, sessionLabels[p.session], typeLabels[p.type], `paper ${p.paper}`, p.paper === null ? "" : `paper ${paperNumber(p.paper, p.variant)}`, p.session].join(" ").toLowerCase().includes(q)));
  }, [data, filters]);
  const groups = useMemo(() => {
    const map = new Map<string, Paper[]>();
    for (const p of shown) {
      const key = filters.sort === "code" ? p.code : filters.sort.startsWith("paper") ? (p.paper === null ? "other" : String(p.paper)) : `${p.year}`;
      map.set(key, [...(map.get(key) ?? []), p]);
    }
    return [...map.entries()].sort(([a], [b]) => {
      if (a === "other") return 1;
      if (b === "other") return -1;
      return (filters.sort === "oldest" || filters.sort === "paper-asc" || filters.sort === "code" ? 1 : -1) * (Number(a) - Number(b));
    }).map(([key, items]) => ({ key, items: items.sort((a, b) => filters.sort.startsWith("paper") || filters.sort === "code" ? b.year - a.year || rank[a.session] - rank[b.session] || a.code.localeCompare(b.code) || (a.paper ?? 99) - (b.paper ?? 99) || (a.variant ?? 0) - (b.variant ?? 0) : rank[a.session] - rank[b.session] || a.code.localeCompare(b.code) || (a.paper ?? 99) - (b.paper ?? 99) || (a.variant ?? 0) - (b.variant ?? 0)) }));
  }, [shown, filters.sort]);
  const set = (key: keyof typeof blank, value: string) => setFilters(current => ({ ...current, [key]: value }));
  const field = (key: keyof typeof blank, label: string, all: string, options: { value: string; label: string }[]) => <label>{t(label)}<select value={filters[key]} onChange={e => set(key, e.target.value)}><option value="">{t(all)}</option>{options.map(o => <option key={o.value} value={o.value}>{t(o.label)}</option>)}</select></label>;
  const title = paperSubjects[subject];
  const filtered = Object.entries(filters).some(([key, value]) => key !== "sort" && value !== "");
  return <><a className="skip-link" href="#main">{t("Skip to content")}</a><SiteHeader /><main id="main" className="shell paper-archive">
    <nav className="paper-breadcrumb" aria-label={t("Breadcrumb")}><Link href="/past-papers">{t("Past Papers")}</Link><span>/</span><Link href="/past-papers#directory-past-papers-igcse">IGCSE</Link><span>/</span><span>{t(title.name)}</span></nav>
    <header className="paper-heading"><p className="section-label">Themiteus prep</p><h1>IGCSE {t(title.name)} {t("Past Papers")}</h1><p>Cambridge IGCSE {t(title.name)} ({title.sources.map(s => s.code).join(" / ")})</p><p className="paper-attribution">{t("Past paper resources are provided by")} <a href="https://pastpapers.papacambridge.com/" target="_blank" rel="noopener noreferrer">PapaCambridge</a>.</p><p className="paper-attribution">{t("The linked archive is operated by a third party. Examination materials remain the property of their respective rights holders.")} <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/" target="_blank" rel="noopener noreferrer">{t("Find official Cambridge examination resources")}</a>.</p></header>
    <div className="paper-notice"><p>{t(data.length === 0 ? "The document index is not available yet. Browse the source archives below." : "The index is incomplete. Browse the source archives for more resources.")}</p><div className="paper-source-links">{title.sources.map(s => <a key={s.code} href={s.url} target="_blank" rel="noopener noreferrer">{t("Browse syllabus")} {s.code} <ExternalLink size={15} aria-hidden="true" /></a>)}</div></div>
    {data.length > 0 && <>
    <div className="paper-controls"><div className="paper-filters">
      {field("year", "Year", "All years", unique(data.map(p => p.year)).reverse().map(v => ({ value: String(v), label: String(v) })))}
      {field("session", "Examination session", "All sessions", (Object.keys(sessionLabels) as PaperSession[]).filter(v => data.some(p => p.session === v)).map(v => ({ value: v, label: sessionLabels[v] })))}
      {field("code", "Syllabus code", "All syllabus codes", unique(data.map(p => p.code)).map(v => ({ value: String(v), label: String(v) })))}
      {field("paper", "Paper number", "All papers", unique(data.map(p => p.paper)).map(v => ({ value: String(v), label: `${t("Paper")} ${v}` })))}
      {field("variant", "Variant", "All variants", unique(data.map(p => p.variant)).map(v => ({ value: String(v), label: `${t("Variant")} ${v}` })))}
      {field("type", "Document type", "All resources", (Object.keys(typeLabels) as Paper["type"][]).filter(v => data.some(p => p.type === v || (v === "specimen" && p.session === "specimen"))).map(v => ({ value: v, label: typeLabels[v] })))}
      <label>{t("Search")}<input value={filters.query} onChange={e => set("query", e.target.value)} placeholder={t("Search past papers...")} type="search" /></label>
      <label>{t("Sort by")}<select value={filters.sort} onChange={e => set("sort", e.target.value)}><option value="newest">{t("Newest first")}</option><option value="oldest">{t("Oldest first")}</option><option value="paper-asc">{t("Paper number: ascending")}</option><option value="paper-desc">{t("Paper number: descending")}</option><option value="code">{t("Syllabus code")}</option></select></label>
    </div><div className="paper-filter-footer"><span aria-live="polite">{shown.length} {t("resources")}</span><button type="button" disabled={!filtered && filters.sort === blank.sort} onClick={() => setFilters(blank)}>{t("Reset filters")}</button></div></div>
    {shown.length === 0 ? <p className="paper-empty">{t("No past papers match your filters.")}</p> : <div className="paper-groups">{groups.map(({ key, items }, index) => <details key={`${filters.sort}-${key}-${filtered}`} open={filtered || index === 0}><summary>{filters.sort.startsWith("paper") ? key === "other" ? t("Other documents") : `${t("Paper")} ${key}` : key}<span>{items.length} {t("resources")}</span></summary><ArchiveRows items={items} paperSort={filters.sort.startsWith("paper") || filters.sort === "code"} t={t} /></details>)}</div>}
    </>}
  </main></>;
}

function ArchiveRows({ items, paperSort, t }: { items: Paper[]; paperSort: boolean; t: (s: string) => string }) {
  const sessions = new Map<string, Paper[]>();
  for (const p of items) { const key = `${p.year}|${p.session}`; sessions.set(key, [...(sessions.get(key) ?? []), p]); }
  return <div className="paper-year">{[...sessions.entries()].map(([key, entries]) => {
    const [year, session] = key.split("|");
    const rows = new Map<string, Paper[]>();
    for (const p of entries) { const row = `${p.code}|${p.paper ?? ""}|${p.variant ?? ""}`; rows.set(row, [...(rows.get(row) ?? []), p]); }
    return <section key={key} className="paper-session"><h2>{paperSort && `${year} · `}{t(sessionLabels[session as PaperSession])}</h2>{[...rows.entries()].map(([row, resources]) => {
      const [code, paper, variant] = row.split("|");
      return <div className="paper-row" key={row}><div><strong>{paper ? `${t("Paper")} ${paperNumber(paper, variant)}` : t("Session resources")}</strong><span>{code}{variant && ` · ${t("Variant")} ${variant}`}</span></div><div className="paper-links">{resources.map(p => <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" title={p.filename}>{t(typeLabels[p.type])} <ExternalLink size={13} aria-hidden="true" /></a>)}</div></div>;
    })}</section>;
  })}</div>;
}
