"use client";

import { Translate } from "./i18n/language";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, ChartNoAxesCombined, ChevronDown, ClipboardCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Suspense, useEffect, useRef, useState } from "react";
import { examGroups, resourceHref, type ExamGroup } from "./exam-groups";
import ThemeToggle from "./theme-toggle";
import LanguageSelector from "./language-selector";
import { useLanguage } from "./i18n/language";

const tools = [
  { href: "/tools/sat-score-calculator", title: "SAT Score Calculator", description: "Calculate your estimated SAT score based on your performance.", Icon: Calculator },
  { href: "/tools/mark-scheme-tester", title: "Mark Scheme Tester", description: "Test your answers against exam mark schemes.", Icon: ClipboardCheck },
  { href: "/tools/grade-predictor", title: "Grade Predictor", description: "Estimate your potential exam grade based on your performance.", Icon: ChartNoAxesCombined },
];

function ToolLinks({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useLanguage();
  return <div className="tool-links">{tools.map(({ href, title, description, Icon }) =>
    <Link href={href} className="tool-link" key={href} onClick={onNavigate}>
      <Icon size={18} aria-hidden="true" />
      <span><span className="tool-title">{t(title)}</span><span className="tool-description">{t(description)}</span></span>
    </Link>
  )}</div>;
}

function SubjectLinks({ group, onNavigate }: { group: ExamGroup; onNavigate: () => void }) {
  const { t } = useLanguage();
  return <div className="exam-subjects">
    {group.subjects.map((subject) => <ul className="exam-subject" aria-label={t(subject.name)} key={subject.slug}>
      <li><Link href={resourceHref("revision-notes", group, subject)} onClick={onNavigate}>{t(subject.resourceLabel)} · {t("Revision Notes")}</Link></li>
      <li><Link href={resourceHref("past-papers", group, subject)} onClick={onNavigate}>{t(subject.resourceLabel)} · {t("Past Papers")}</Link></li>
    </ul>)}
    {group.additionalLinks && <ul className="exam-explore" aria-label={t("Explore all resources")}>
      {group.additionalLinks.map((link) => <li key={link.href}><Link href={link.href} onClick={onNavigate}>{t(link.label)}</Link></li>)}
    </ul>}
  </div>;
}

export default function SiteHeader() {
  return <Suspense fallback={<HeaderContent pathname={null} />}><HeaderWithPathname /></Suspense>;
}

function HeaderWithPathname() {
  return <HeaderContent pathname={usePathname()} />;
}

function HeaderContent({ pathname }: { pathname: string | null }) {
  const { t } = useLanguage();
  const [examsOpen, setExamsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const examsRef = useRef<HTMLButtonElement>(null);
  const toolsRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const examPage = pathname === "/past-papers" || !!pathname?.startsWith("/past-papers/");
  const revisionPage = pathname === "/revision-notes" || !!pathname?.startsWith("/revision-notes/");

  useEffect(() => {
    const mobileLayout = window.matchMedia("(max-width: 1300px)");
    function resetMenus() {
      setExamsOpen(false);
      setToolsOpen(false);
      setMobileOpen(false);
    }
    mobileLayout.addEventListener("change", resetMenus);
    return () => mobileLayout.removeEventListener("change", resetMenus);
  }, []);

  useEffect(() => {
    if (!examsOpen && !toolsOpen && !mobileOpen) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element;
      if (!target.closest(".exams-trigger, .exams-menu")) setExamsOpen(false);
      if (!target.closest(".tools-dropdown")) setToolsOpen(false);
      if (!target.closest(".theme-toggle, .language-selector, .menu-toggle, .mobile-nav")) setMobileOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (examsOpen) {
        setExamsOpen(false);
        examsRef.current?.focus();
      } else if (toolsOpen) {
        setToolsOpen(false);
        toolsRef.current?.focus();
      } else {
        setMobileOpen(false);
        mobileRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [examsOpen, toolsOpen, mobileOpen]);

  function closeMenus() {
    setExamsOpen(false);
    setToolsOpen(false);
    setMobileOpen(false);
  }

  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="brand-logo brand-logo-themed" href="/" aria-label="Themiteus prep home" onClick={closeMenus}>
        <Image className="brand-logo-light" src="/assets/themiteus-prep-logo.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, (max-width: 1100px) 164px, 192px" preload suppressHydrationWarning />
        <Image className="brand-logo-dark" src="/assets/themiteus-prep-logo-dark.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, (max-width: 1100px) 164px, 192px" suppressHydrationWarning />
      </Link>
      <nav className="desktop-nav" aria-label={t("Main navigation")}>
        <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMenus}><Translate text={"Home"} /></Link>
        <Link href="/revision-notes" className={revisionPage ? "nav-active" : undefined} aria-current={pathname === "/revision-notes" ? "page" : undefined} onClick={closeMenus}><Translate text={"Revision Notes"} /></Link>
        <button ref={examsRef} className={`exams-trigger${examPage ? " nav-active" : ""}`} type="button" aria-expanded={examsOpen} aria-controls="exams-menu" onClick={() => { setToolsOpen(false); setExamsOpen((open) => !open); }}>
          <Translate text={"Exams"} />{" "}<ChevronDown size={14} aria-hidden="true" className={examsOpen ? "chevron-open" : ""} />
        </button>
        <Link href="/about-us" aria-current={pathname === "/about-us" ? "page" : undefined} onClick={closeMenus}><Translate text={"About Us"} /></Link>
        <Link href="/support" aria-current={pathname === "/support" ? "page" : undefined} onClick={closeMenus}><Translate text={"Support"} /></Link>
        <div className="tools-dropdown">
          <button ref={toolsRef} className={`exams-trigger${pathname?.startsWith("/tools/") ? " nav-active" : ""}`} type="button" aria-expanded={toolsOpen} aria-controls="tools-menu" onClick={() => { setExamsOpen(false); setToolsOpen((open) => !open); }}>
            {t("Tools")} <ChevronDown size={14} aria-hidden="true" className={toolsOpen ? "chevron-open" : ""} />
          </button>
          <AnimatePresence initial={false}>
            {toolsOpen && <motion.nav id="tools-menu" className="tools-menu" aria-label={t("Tools")}
              initial={reducedMotion ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.16 } }}
              transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
              <ToolLinks onNavigate={closeMenus} />
            </motion.nav>}
          </AnimatePresence>
        </div>
      </nav>
      <AnimatePresence initial={false}>
        {examsOpen && <motion.nav id="exams-menu" className="exams-menu" aria-label={t("Exam subjects")}
          initial={reducedMotion ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.16 } }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
          <div className="shell exam-groups">
            {examGroups.map((group) => <section className="exam-group" key={group.slug} aria-labelledby={`exam-${group.slug}`}>
              <h2 id={`exam-${group.slug}`}>{t(group.name)}</h2>
              <SubjectLinks group={group} onNavigate={closeMenus} />
            </section>)}
          </div>
        </motion.nav>}
      </AnimatePresence>
      <div className="header-controls"><ThemeToggle /><LanguageSelector /><Link className="header-action" href="/dashboard" onClick={closeMenus}>{t("Start now")}</Link><button ref={mobileRef} className="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{t(mobileOpen ? "Close" : "Menu")}</button></div>
    </div>
    <nav className="mobile-nav" id="mobile-nav" hidden={!mobileOpen} aria-label={t("Mobile navigation")}>
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMenus}><Translate text={"Home"} /></Link>
      <Link href="/revision-notes" className={revisionPage ? "nav-active" : undefined} aria-current={pathname === "/revision-notes" ? "page" : undefined} onClick={closeMenus}><Translate text={"Revision Notes"} /></Link>
      <div className={`mobile-exams-label${examPage ? " nav-active" : ""}`}><Translate text={"Exams"} /></div>
      <div className="mobile-exam-groups">
        {examGroups.map((group) => <details className="mobile-exam-group" key={group.slug}>
          <summary>{t(group.name)}<ChevronDown size={16} aria-hidden="true" /></summary>
          <SubjectLinks group={group} onNavigate={closeMenus} />
        </details>)}
      </div>
      <Link href="/about-us" aria-current={pathname === "/about-us" ? "page" : undefined} onClick={closeMenus}><Translate text={"About Us"} /></Link>
      <Link href="/support" aria-current={pathname === "/support" ? "page" : undefined} onClick={closeMenus}><Translate text={"Support"} /></Link>
      <details className="mobile-exam-group mobile-tools">
        <summary>{t("Tools")}<ChevronDown size={16} aria-hidden="true" /></summary>
        <ToolLinks onNavigate={closeMenus} />
      </details>
      <Link className="mobile-sample-link" href="/dashboard" onClick={closeMenus}><Translate text={"Start now"} /></Link>
    </nav>
  </header>;
}
