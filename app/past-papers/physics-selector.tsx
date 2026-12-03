"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "../site-header";
import { useLanguage } from "../i18n/language";
import { physicsText } from "./physics-translations";
import { syllabusLabels, syllabusSubjects, type SyllabusSubject } from "./syllabus-config";
import "./papers.css";

export default function PhysicsSelector({ subject = "physics" }: { subject?: SyllabusSubject }) {
  const { language, t: translate } = useLanguage();
  const t = physicsText(language);
  const config = syllabusSubjects[subject];
  const { name, standard, nineOne } = syllabusLabels(subject, t, translate);
  const titles = [standard, nineOne];
  return <>
    <a className="skip-link" href="#main">{t.skip}</a><SiteHeader />
    <main id="main" className="shell paper-archive physics-selector-page">
      <nav className="paper-breadcrumb" aria-label={t.breadcrumb}><Link href="/past-papers">{t.pastPapers}</Link><span>/</span><Link href="/past-papers#directory-past-papers-igcse">IGCSE</Link><span>/</span><span>{name}</span></nav>
      <header className="paper-heading"><p className="section-label">Themiteus prep</p><h1>IGCSE {name}</h1><p>{t.description}</p></header>
      <div className="physics-syllabus-grid">
        {config.codes.map((code, index) => <Link key={code} href={`/past-papers/igcse/${subject}/${code}`} className="physics-syllabus-card">
          <h2>{titles[index]}</h2>
          <div className="physics-syllabus-details">
            <div className="physics-syllabus-code"><span>{t.syllabusCode}</span><strong>{code}</strong></div>
            <div className="physics-syllabus-grading"><span>{t.grading}</span><strong>{index === 0 || subject === "french" ? "A*-G" : "9-1"}</strong></div>
          </div>
          <span className="physics-syllabus-button">{t.explore} <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>)}
      </div>
    </main>
  </>;
}
