"use client";

import { Translate } from "./i18n/language";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calculator, ChartNoAxesCombined, ChevronDown, ClipboardCheck, Map, MessageSquareText, Star, UserRound, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Suspense, useEffect, useRef, useState, type RefObject } from "react";
import { examGroups, resourceHref, type ExamGroup } from "./exam-groups";
import ThemeToggle from "./theme-toggle";
import LanguageSelector from "./language-selector";
import { useLanguage } from "./i18n/language";
import "./header-refinement.css";
import { useLocalAuthTest } from "./lib/supabase/use-local-auth";

type MenuItem = { href: string; title: string; description: string; Icon: LucideIcon };
type MenuName = "exams" | "tools" | "community";

const tools: MenuItem[] = [
  { href: "/tools/sat-score-calculator", title: "SAT Score Calculator", description: "Calculate your estimated SAT score based on your performance.", Icon: Calculator },
  { href: "/tools/questions-by-topics", title: "Questions by Topics", description: "Practice exam questions organized by topic to strengthen your understanding.", Icon: ClipboardCheck },
  { href: "/tools/grade-predictor", title: "Grade Predictor", description: "Estimate your potential exam grade based on your performance.", Icon: ChartNoAxesCombined },
];

const community: MenuItem[] = [
  { href: "/reviews", title: "Reviews", description: "See what students and teachers say.", Icon: Star },
  { href: "/feedback", title: "Feedback", description: "Share an idea or report a problem.", Icon: MessageSquareText },
  { href: "/roadmap", title: "Roadmap", description: "See what is live, in progress and coming next.", Icon: Map },
];

function MenuLinks({ items, onNavigate }: { items: MenuItem[]; onNavigate: () => void }) {
  const { t } = useLanguage();
  return <div className="tool-links">{items.map(({ href, title, description, Icon }) =>
    <Link href={href} className="tool-link" key={href} onClick={onNavigate}>
      <Icon size={18} aria-hidden="true" />
      <span><span className="tool-title">{t(title)}</span><span className="tool-description">{t(description)}</span></span>
    </Link>
  )}</div>;
}

function MenuDropdown({ id, label, items, open, active, triggerRef, onToggle, onNavigate }: {
  id: string; label: string; items: MenuItem[]; open: boolean; active: boolean;
  triggerRef: RefObject<HTMLButtonElement | null>; onToggle: () => void; onNavigate: () => void;
}) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  return <div className="tools-dropdown">
    <button ref={triggerRef} className={`exams-trigger${active ? " nav-active" : ""}`} type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
      {t(label)} <ChevronDown size={14} aria-hidden="true" className={open ? "chevron-open" : ""} />
    </button>
    <AnimatePresence initial={false}>
      {open && <motion.nav id={id} className="tools-menu" aria-label={t(label)}
        initial={reducedMotion ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.16 } }}
        transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
        <MenuLinks items={items} onNavigate={onNavigate} />
      </motion.nav>}
    </AnimatePresence>
  </div>;
}

function SubjectLinks({ group, onNavigate }: { group: ExamGroup; onNavigate: () => void }) {
  const { t } = useLanguage();
  return <div className={`exam-subjects exam-subjects-${group.slug}`}>
    {group.subjects.filter((subject) => subject.revisionNotesAvailable || subject.pastPapersAvailable).map((subject) => <div className="exam-subject" key={subject.slug}>
      <span className="exam-subject-name">{t(subject.resourceLabel)}</span>
      <div className="exam-subject-links">
        {subject.revisionNotesAvailable && <Link href={resourceHref("revision-notes", group, subject)} aria-label={`${t(subject.resourceLabel)}: ${t("Revision Notes")}`} onClick={onNavigate}>{t("Revision Notes")}</Link>}
        {subject.revisionNotesAvailable && subject.pastPapersAvailable && <span aria-hidden="true">·</span>}
        {subject.pastPapersAvailable && <Link href={resourceHref("past-papers", group, subject)} aria-label={`${t(subject.resourceLabel)}: ${t("Past Papers")}`} onClick={onNavigate}>{t("Past Papers")}</Link>}
      </div>
    </div>)}
  </div>;
}

export default function SiteHeader() {
  return <Suspense fallback={<HeaderContent pathname={null} />}><HeaderWithPathname /></Suspense>;
}

function HeaderWithPathname() {
  return <HeaderContent pathname={usePathname()} />;
}

function HeaderContent({ pathname }: { pathname: string | null }) {
  const { t, language } = useLanguage();
  const authEnabled = useLocalAuthTest();
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null);
  const examsOpen = openMenu === "exams";
  const [mobileOpen, setMobileOpen] = useState(false);
  const examsRef = useRef<HTMLButtonElement>(null);
  const toolsRef = useRef<HTMLButtonElement>(null);
  const communityRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();
  const examPage = pathname === "/past-papers" || !!pathname?.startsWith("/past-papers/") || pathname === "/revision-notes" || !!pathname?.startsWith("/revision-notes/");
  const communityPage = community.some((item) => item.href === pathname);

  useEffect(() => {
    const mobileLayout = window.matchMedia("(max-width: 1300px)");
    function resetMenus() {
      setOpenMenu(null);
      setMobileOpen(false);
    }
    mobileLayout.addEventListener("change", resetMenus);
    return () => mobileLayout.removeEventListener("change", resetMenus);
  }, []);

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element;
      if (!target.closest(".exams-trigger, .exams-menu, .tools-menu")) setOpenMenu(null);
      if (!target.closest(".theme-toggle, .language-selector, .menu-toggle, .mobile-nav")) setMobileOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (openMenu) {
        setOpenMenu(null);
        ({ exams: examsRef, tools: toolsRef, community: communityRef })[openMenu].current?.focus();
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
  }, [openMenu, mobileOpen]);

  function closeMenus() {
    setOpenMenu(null);
    setMobileOpen(false);
  }

  function toggleMenu(menu: MenuName) {
    setOpenMenu((current) => current === menu ? null : menu);
  }

  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="brand-logo brand-logo-themed" href="/" aria-label="Themiteus prep home" onClick={closeMenus}>
        <Image className="brand-logo-light" src="/assets/themiteus-prep-logo.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, (max-width: 1100px) 164px, 192px" preload suppressHydrationWarning />
        <Image className="brand-logo-dark" src="/assets/themiteus-prep-logo-dark.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, (max-width: 1100px) 164px, 192px" suppressHydrationWarning />
      </Link>
      <nav className="desktop-nav" aria-label={t("Main navigation")}>
        <button ref={examsRef} className={`exams-trigger${examPage ? " nav-active" : ""}`} type="button" aria-expanded={examsOpen} aria-controls="exams-menu" onClick={() => toggleMenu("exams")}>
          <Translate text={"Exams"} />{" "}<ChevronDown size={14} aria-hidden="true" className={examsOpen ? "chevron-open" : ""} />
        </button>
        <MenuDropdown id="tools-menu" label="Tools" items={tools} open={openMenu === "tools"} active={!!pathname?.startsWith("/tools/")} triggerRef={toolsRef} onToggle={() => toggleMenu("tools")} onNavigate={closeMenus} />
        <MenuDropdown id="community-menu" label="Community" items={community} open={openMenu === "community"} active={communityPage} triggerRef={communityRef} onToggle={() => toggleMenu("community")} onNavigate={closeMenus} />
        <Link href="/about-us" aria-current={pathname === "/about-us" ? "page" : undefined} onClick={closeMenus}><Translate text={"About Us"} /></Link>
        <Link href="/support" aria-current={pathname === "/support" ? "page" : undefined} onClick={closeMenus}><Translate text={"Support"} /></Link>
      </nav>
      <AnimatePresence initial={false}>
        {examsOpen && <motion.nav id="exams-menu" className="exams-menu" aria-label={t("Exam subjects")}
          initial={reducedMotion ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.16 } }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
          <div className="exam-menu-grid">
            <section className="exam-menu-column"><h2>{t("DİM Year 9 Graduation")}</h2><SubjectLinks group={examGroups[0]} onNavigate={closeMenus} /></section>
            <section className="exam-menu-column exam-menu-igcse"><h2>{t("Cambridge IGCSE")}</h2><SubjectLinks group={examGroups[1]} onNavigate={closeMenus} /></section>
          </div>
          <div className="exam-menu-footer"><Link href="/revision-notes" onClick={closeMenus}>{t("Explore all revision notes")}</Link><Link href="/past-papers" onClick={closeMenus}>{t("Explore all past papers")}</Link></div>
        </motion.nav>}
      </AnimatePresence>
      <div className="header-controls"><ThemeToggle /><LanguageSelector />{authEnabled && <Link href="/dashboard/account" aria-label={language === "ru" ? "Аккаунт" : language === "az" ? "Hesab" : "Account"} title={language === "ru" ? "Аккаунт" : language === "az" ? "Hesab" : "Account"} onClick={closeMenus}><UserRound size={19}/></Link>}<Link className="header-action" href="/dashboard" onClick={closeMenus}>{t("Start preparing")}</Link><button ref={mobileRef} className="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{t(mobileOpen ? "Close" : "Menu")}</button></div>
    </div>
    <nav className="mobile-nav" id="mobile-nav" hidden={!mobileOpen} aria-label={t("Mobile navigation")}>
      <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMenus}><Translate text={"Home"} /></Link>
      <div className={`mobile-exams-label${examPage ? " nav-active" : ""}`}><Translate text={"Exams"} /></div>
      <div className="mobile-exam-directory"><Link href="/revision-notes" onClick={closeMenus}>{t("Revision Notes")}</Link><Link href="/past-papers" onClick={closeMenus}>{t("Past Papers")}</Link></div>
      <div className="mobile-exam-groups">
        <details className="mobile-exam-group"><summary>{t("DİM Year 9 Graduation")}<ChevronDown size={16} aria-hidden="true" /></summary><SubjectLinks group={examGroups[0]} onNavigate={closeMenus} /></details>
        <details className="mobile-exam-group"><summary>{t("Cambridge IGCSE")}<ChevronDown size={16} aria-hidden="true" /></summary><SubjectLinks group={examGroups[1]} onNavigate={closeMenus} /></details>
      </div>
      <details className="mobile-exam-group mobile-tools">
        <summary>{t("Tools")}<ChevronDown size={16} aria-hidden="true" /></summary>
        <MenuLinks items={tools} onNavigate={closeMenus} />
      </details>
      <details className="mobile-exam-group mobile-tools">
        <summary>{t("Community")}<ChevronDown size={16} aria-hidden="true" /></summary>
        <MenuLinks items={community} onNavigate={closeMenus} />
      </details>
      <Link href="/about-us" aria-current={pathname === "/about-us" ? "page" : undefined} onClick={closeMenus}><Translate text={"About Us"} /></Link>
      <Link href="/support" aria-current={pathname === "/support" ? "page" : undefined} onClick={closeMenus}><Translate text={"Support"} /></Link>
      <Link className="mobile-sample-link" href="/dashboard" onClick={closeMenus}><Translate text={"Start preparing"} /></Link>
    </nav>
  </header>;
}
