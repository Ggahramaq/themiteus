"use client";

import Link from "next/link";
import { ExternalLink, Headphones } from "lucide-react";
import { useMemo, useState } from "react";
import SiteHeader from "../site-header";
import { useLanguage } from "../i18n/language";
import { physicsText } from "./physics-translations";
import { filterPhysicsPapers, sessionOrder, type PhysicsPaper } from "./physics-data";
import { paperNumber } from "./paper-number";
import { syllabusLabels, syllabusSubjects, type SyllabusSubject } from "./syllabus-config";
import "./papers.css";

function validAudioUrl(value?: string | null) {
  try { return !!value && new URL(value).protocol === "https:"; } catch { return false; }
}

const initial = { year: "", session: "", paper: "", variant: "" };

export default function PhysicsArchive({ subject = "physics", code, papers, markSchemesEnabled = subject === "physics" }: { subject?: SyllabusSubject; code: string; papers: PhysicsPaper[]; markSchemesEnabled?: boolean }) {
  const { language, t: translate } = useLanguage();
  const t = physicsText(language);
  const config = syllabusSubjects[subject];
  const { name, standard, nineOne } = syllabusLabels(subject, t, translate);
  const selectorHref = `/past-papers/igcse/${subject}`;
  const [filters, setFilters] = useState(initial);
  const unique = (values: (string | number | null)[]) => [...new Set(values.filter((v): v is string | number => v !== null))].sort((a, b) => String(a).localeCompare(String(b), undefined, { numeric: true }));
  const sessionName = (session: string) => session === "March" || session === "Feb/March" ? t.march : session === "May/June" ? t.june : session === "Oct/Nov" ? t.november : session;
  const shown = useMemo(() => filterPhysicsPapers(papers, filters), [papers, filters]);
  const groups = useMemo(() => {
    const byYear = new Map<number, Map<string, PhysicsPaper[]>>();
    for (const paper of shown) {
      if (!byYear.has(paper.year)) byYear.set(paper.year, new Map());
      const sessions = byYear.get(paper.year)!;
      if (!sessions.has(paper.session)) sessions.set(paper.session, []);
      sessions.get(paper.session)!.push(paper);
    }
    return [...byYear];
  }, [shown]);
  const field = (key: keyof typeof initial, label: string, all: string, options: { value: string; label: string }[]) => <label>{label}<select value={filters[key]} onChange={e => setFilters(current => ({ ...current, [key]: e.target.value }))}><option value="">{all}</option>{options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a><SiteHeader />
    <main id="main" className="shell paper-archive">
      <nav className="paper-breadcrumb" aria-label={t.breadcrumb}><Link href="/past-papers">{t.pastPapers}</Link><span>/</span><Link href="/past-papers#directory-past-papers-igcse">IGCSE</Link><span>/</span><Link href={selectorHref}>{name}</Link><span>/</span><span>{code}</span></nav>
      <header className="paper-heading"><p className="section-label">Themiteus prep</p><h1>IGCSE {name} {code}</h1><p>{code === config.codes[0] ? standard : nineOne} · {t.syllabusCode}: {code}</p><Link className="physics-change" href={selectorHref}>{t.change}</Link><p className="paper-attribution">{t.attribution} <a href="https://pastpapers.papacambridge.com/" target="_blank" rel="noopener noreferrer">PapaCambridge</a>.</p><p className="paper-attribution">{translate("The linked archive is operated by a third party. Examination materials remain the property of their respective rights holders.")} <a href="https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-upper-secondary/cambridge-igcse/" target="_blank" rel="noopener noreferrer">{translate("Find official Cambridge examination resources")}</a>.</p>{subject === "english" && <p className="paper-attribution">{t.independence}</p>}</header>
      <div className="paper-controls"><div className="paper-filters">
        {field("year", t.year, t.allYears, unique(papers.map(p => p.year)).reverse().map(v => ({ value: String(v), label: String(v) })))}
        {field("session", t.session, t.allSessions, unique(papers.map(p => p.session)).sort((a, b) => (sessionOrder[String(a)] ?? 99) - (sessionOrder[String(b)] ?? 99)).map(v => ({ value: String(v), label: sessionName(String(v)) })))}
        {field("paper", t.paper, t.allPapers, unique(papers.map(p => p.paper)).map(v => ({ value: String(v), label: `${t.paperLabel} ${v}` })))}
        {field("variant", t.variant, t.allVariants, unique(papers.map(p => p.variant)).map(v => ({ value: String(v), label: `${t.variant} ${v}` })))}
      </div><div className="paper-filter-footer"><span aria-live="polite">{shown.length} {t.papers}</span><button type="button" disabled={!Object.values(filters).some(Boolean)} onClick={() => setFilters(initial)}>{t.reset}</button></div></div>
      {groups.length === 0 ? <p className="paper-empty">{t.noResults}</p> : <div className="paper-groups">{groups.map(([year, sessions], index) => <details key={`${year}-${JSON.stringify(filters)}`} open={index === 0 || Object.values(filters).some(Boolean)}><summary>{year}<span className="physics-year-count">{[...sessions.values()].reduce((count, entries) => count + entries.length, 0)} {t.papers}</span></summary><div className="paper-year">{[...sessions].map(([session, entries]) => <section className="paper-session" key={session}><h2>{sessionName(session)}</h2>{entries.map((paper, entryIndex) => <div className="paper-row" key={`${paper.pdfUrl}-${entryIndex}`}><div><strong>{t.paperLabel} {paperNumber(paper.paper, paper.variant)}</strong><span>{code}{paper.variant !== null && ` · ${t.variant} ${paper.variant}`}</span></div><div className="paper-links"><a className={markSchemesEnabled || subject === "english" ? "paper-action paper-action-primary" : undefined} href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" title={paper.title}>{t.questionPaper} <ExternalLink size={13} aria-hidden="true" /></a>{markSchemesEnabled && (paper.markSchemeUrl ? <a className="paper-action paper-action-secondary" href={paper.markSchemeUrl} target="_blank" rel="noopener noreferrer">{t.markScheme} <ExternalLink size={13} aria-hidden="true" /></a> : subject === "physics" ? <span>{t.markSchemeUnavailable}</span> : null)}{validAudioUrl(paper.insertUrl) && <a className="paper-action paper-action-secondary" href={paper.insertUrl!} target="_blank" rel="noopener noreferrer">{t.viewInsert} <ExternalLink size={13} aria-hidden="true" /></a>}{validAudioUrl(paper.transcriptUrl) && <a className="paper-action paper-action-secondary" href={paper.transcriptUrl!} target="_blank" rel="noopener noreferrer">{t.viewTranscript} <ExternalLink size={13} aria-hidden="true" /></a>}{validAudioUrl(paper.audioUrl) && <a className={markSchemesEnabled || subject === "english" ? "paper-action paper-action-secondary" : undefined} href={paper.audioUrl!} target="_blank" rel="noopener noreferrer"><Headphones size={13} aria-hidden="true" /> {translate("Listen to audio")}</a>}</div></div>)}</section>)}</div></details>)}</div>}
    </main>
  </>;
}
