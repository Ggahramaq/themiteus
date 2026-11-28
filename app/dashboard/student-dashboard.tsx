"use client";

import { Translate, useLanguage } from "../i18n/language";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, BookOpen, CalendarDays, Check, ChevronRight, CircleHelp, ClipboardList, Compass, GraduationCap, LayoutGrid, LibraryBig, Menu, PanelLeftClose, X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { examGroups, resourceHref } from "../exam-groups";
import ThemeToggle from "../theme-toggle";
import LanguageSelector from "../language-selector";

const storageKey = "themiteus-dashboard-onboarding-v1";
const storageEvent = "themiteus-dashboard-update";
const emptyState = '{"checked":[],"dismissed":false}';
let memoryState = emptyState;

type ChecklistState = { checked: string[]; dismissed: boolean };
const tasks = [
  { id: "notes", title: "Explore revision notes", description: "Find a subject to begin with.", href: "/revision-notes", icon: BookOpen },
  { id: "exams", title: "Choose an examination", description: "Explore DIM, IGCSE and SAT.", href: "#exams", icon: Compass },
  { id: "subject", title: "Find your first subject", description: "See the subjects available to explore.", href: "#exams", icon: GraduationCap },
  { id: "papers", title: "Explore past papers", description: "Find your exam and subject.", href: "/past-papers", icon: ClipboardList },
] as const;

function subscribe(callback: () => void) {
  window.addEventListener(storageEvent, callback);
  window.addEventListener("storage", callback);
  return () => { window.removeEventListener(storageEvent, callback); window.removeEventListener("storage", callback); };
}
function readState() {
  try { return localStorage.getItem(storageKey) || memoryState; } catch { return memoryState; }
}
function parseState(value: string): ChecklistState {
  try {
    const parsed = JSON.parse(value);
    return { checked: Array.isArray(parsed.checked) ? parsed.checked.filter((item: unknown): item is string => typeof item === "string") : [], dismissed: parsed.dismissed === true };
  } catch { return { checked: [], dismissed: false }; }
}
function saveState(value: ChecklistState) {
  memoryState = JSON.stringify(value);
  try { localStorage.setItem(storageKey, memoryState); } catch { /* Retain the checklist for this session. */ }
  window.dispatchEvent(new Event(storageEvent));
}

function Sidebar({ open, close, sidebarRef, closeRef }: { open: boolean; close: () => void; sidebarRef: React.RefObject<HTMLElement | null>; closeRef: React.RefObject<HTMLButtonElement | null> }) {
  const { t } = useLanguage();
  return <>
    {open && <button className="dash-backdrop" aria-label={t("Close navigation")} aria-hidden="true" tabIndex={-1} onClick={close} />}
    <aside ref={sidebarRef} className={`dash-sidebar${open ? " is-open" : ""}`} id="dashboard-navigation" aria-label={t("Dashboard navigation")} role={open ? "dialog" : undefined} aria-modal={open ? true : undefined}>
      <div className="dash-brand-row">
        <Link className="brand-logo brand-logo-themed dash-brand" href="/" aria-label="Themiteus prep home" onClick={close}>
          <Image className="brand-logo-light" src="/assets/themiteus-prep-logo.png" alt="" width={2172} height={724} sizes="155px" priority />
          <Image className="brand-logo-dark" src="/assets/themiteus-prep-logo-dark.png" alt="" width={2172} height={724} sizes="155px" />
        </Link>
        <button ref={closeRef} className="dash-close" aria-label={t("Close navigation")} onClick={close}><PanelLeftClose size={19} /></button>
      </div>
      <nav className="dash-nav" aria-label={t("Student workspace")}>
        <p className="dash-nav-label"><Translate text={"Overview"} /></p>
        <Link href="/dashboard" className="dash-nav-link is-active" aria-current="page" onClick={close}><LayoutGrid size={17} /><Translate text={"Dashboard"} /></Link>
        <p className="dash-nav-label"><Translate text={"Study"} /></p>
        <Link href="/revision-notes" className="dash-nav-link" onClick={close}><BookOpen size={17} /><Translate text={"Revision Notes"} /></Link>
        <Link href="/past-papers" className="dash-nav-link" onClick={close}><ClipboardList size={17} /><Translate text={"Past Papers"} /></Link>
        <a href="#exams" className="dash-nav-link" onClick={close}><Compass size={17} /><Translate text={"Exams"} /></a>
      </nav>
    </aside>
  </>;
}

function GettingStarted() {
  const { t } = useLanguage();
  const state = parseState(useSyncExternalStore(subscribe, readState, () => emptyState));
  const [reviewCompleted, setReviewCompleted] = useState(false);
  const completed = tasks.filter((task) => state.checked.includes(task.id)).length;
  if (state.dismissed) return <button className="dash-restore" onClick={() => saveState({ ...state, dismissed: false })}><Translate text={"Show getting started"} />{" "}<ChevronRight size={15} /></button>;
  if (completed === tasks.length && !reviewCompleted) return <button className="dash-restore" onClick={() => setReviewCompleted(true)}><Check size={15} /> <Translate text={"Getting started complete · Review steps"} />{" "}<ChevronRight size={15} /></button>;
  function toggle(id: string) {
    saveState({ ...state, checked: state.checked.includes(id) ? state.checked.filter((item) => item !== id) : [...state.checked, id] });
  }
  return <section className="dash-card dash-onboarding" aria-labelledby="getting-started-title">
    <div className="dash-card-heading dash-onboarding-heading">
      <div><h2 id="getting-started-title"><Translate text={"Getting started"} /></h2><p><Translate text={"Everything you need to begin preparing with confidence."} /></p></div>
      <div className="dash-onboarding-actions"><span className="dash-progress-label">{completed} <Translate text={"of"} />{" "}{tasks.length} <Translate text={"complete"} /></span><button className="dash-icon-button" aria-label={t("Dismiss getting started")} onClick={() => saveState({ ...state, dismissed: true })}><X size={17} /></button></div>
    </div>
    <div className="dash-progress-track" role="progressbar" aria-label={t("Getting started completion")} aria-valuemin={0} aria-valuemax={tasks.length} aria-valuenow={completed}><span style={{ width: `${completed / tasks.length * 100}%` }} /></div>
    <div className="dash-tasks">
      {tasks.map(({ id, title, description, href, icon: Icon }) => <div className="dash-task" key={id}>
        <button className={`dash-check${state.checked.includes(id) ? " is-checked" : ""}`} type="button" role="checkbox" aria-checked={state.checked.includes(id)} aria-label={`${t(state.checked.includes(id) ? "Mark incomplete" : "Mark complete")}: ${t(title)}`} onClick={() => toggle(id)}>{state.checked.includes(id) && <Check size={13} />}</button>
        <Link href={href} className="dash-task-link"><span className="dash-task-title"><Icon size={15} />{t(title)}<ArrowRight size={15} /></span><span>{t(description)}</span></Link>
      </div>)}
    </div>
    <p className="dash-check-hint"><Translate text={"Check off each step when you have completed it. Saved on this device."} /></p>
  </section>;
}

function StudyActivity() {
  const { language, t } = useLanguage();
  const localDay = useSyncExternalStore(() => () => {}, () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }, () => "");
  const date = localDay ? new Date(`${localDay}T12:00:00`) : null;
  const year = date?.getFullYear() ?? 2000;
  const month = date?.getMonth() ?? 0;
  const first = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const slots = Math.ceil((first + days) / 7) * 7;
  return <section className="dash-card dash-activity" aria-labelledby="activity-title">
    <div className="dash-card-heading dash-card-heading-border"><div><h2 id="activity-title"><Translate text={"Study activity"} /></h2><p><Translate text={"A little progress adds up."} /></p></div><CalendarDays size={17} aria-hidden="true" /></div>
    <div className="dash-activity-body">
      <div className="dash-calendar-top"><strong>{date ? date.toLocaleDateString(language, { month: "long", year: "numeric" }) : t("This month")}</strong><span><Translate text={"Activity calendar"} /></span></div>
      <div className="dash-calendar" aria-label={t("Activity tracking is not available yet.")}>
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span className="dash-weekday" key={`${day}-${index}`}>{day}</span>)}
        {Array.from({ length: slots }, (_, index) => { const day = index - first + 1; return <span key={index} className={`dash-calendar-cell${day < 1 || day > days || !date ? " is-blank" : ""}${date && day === date.getDate() ? " is-today" : ""}`} aria-hidden="true" />; })}
      </div>
      <p className="dash-activity-note"><Translate text={"Activity tracking is not available yet."} /></p>
    </div>
  </section>;
}

export default function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => {
    if (!menuOpen) {
      if (wasOpen.current) menuButton.current?.focus();
      wasOpen.current = false;
      return;
    }
    wasOpen.current = true;
    closeButton.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") { setMenuOpen(false); return; }
      if (event.key !== "Tab") return;
      const focusable = sidebar.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!sidebar.current?.contains(document.activeElement)) { event.preventDefault(); (event.shiftKey ? last : first).focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    function onResize() { if (window.matchMedia("(min-width: 821px)").matches) setMenuOpen(false); }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKeyDown); window.removeEventListener("resize", onResize); };
  }, [menuOpen]);

  return <div className="dashboard-app">
    <a className="skip-link" href="#dashboard-main"><Translate text={"Skip to content"} /></a>
    <Sidebar open={menuOpen} close={() => setMenuOpen(false)} sidebarRef={sidebar} closeRef={closeButton} />
    <div className="dash-workspace" inert={menuOpen || undefined}>
      <header className="dash-topbar"><div className="dash-topbar-title"><button ref={menuButton} className="dash-menu-button" aria-label="Open navigation" aria-expanded={menuOpen} aria-controls="dashboard-navigation" onClick={() => setMenuOpen(true)}><Menu size={21} /></button><LayoutGrid size={17} /><span><Translate text={"Dashboard"} /></span></div><div className="dash-topbar-actions"><ThemeToggle /><LanguageSelector /></div></header>
      <main id="dashboard-main" className="dash-main">
        <div className="dash-welcome"><div><span className="dash-eyebrow"><span /> <Translate text={"YOUR LEARNING SPACE"} /></span><h1><Translate text={"Welcome to your learning space"} /><span className="dash-title-dot">.</span></h1><p><Translate text={"Find your next step and make space for progress."} /></p></div><Link href="/revision-notes" className="dash-primary"><Translate text={"Continue studying"} />{" "}<ArrowRight size={16} /></Link></div>
        <GettingStarted />
        <div className="dash-content-grid">
          <section className="dash-card dash-study-card"><div className="dash-card-heading dash-card-heading-border"><div><h2><Translate text={"Today’s plan"} /></h2><p><Translate text={"A good place to start."} /></p></div><CalendarDays size={17} /></div><div className="dash-card-body"><span className="dash-empty-icon"><CalendarDays size={20} /></span><h3><Translate text={"Your study plan starts here"} /></h3><p><Translate text={"Planning tools aren’t available yet. For now, explore a subject at your own pace."} /></p><Link className="dash-text-link" href="/revision-notes"><Translate text={"Explore revision notes"} />{" "}<ArrowRight size={15} /></Link></div></section>
          <section className="dash-card dash-study-card"><div className="dash-card-heading dash-card-heading-border"><div><h2><Translate text={"Continue learning"} /></h2><p><Translate text={"Find your next starting point."} /></p></div><BookOpen size={17} /></div><div className="dash-card-body"><span className="dash-empty-icon"><LibraryBig size={20} /></span><h3><Translate text={"Start with a subject"} /></h3><p><Translate text={"Choose an exam and explore the revision notes and past paper pages for its subjects."} /></p><a className="dash-text-link" href="#exams"><Translate text={"Explore exams"} />{" "}<ArrowRight size={15} /></a></div></section>
          <StudyActivity />
        </div>
        <section className="dash-exams-section" id="exams" aria-labelledby="exams-title"><div className="dash-section-title"><div><span className="dash-eyebrow"><Translate text={"FIND YOUR PATH"} /></span><h2 id="exams-title"><Translate text={"Explore by exam"} /></h2><p><Translate text={"Choose a subject to find its resource pages."} /></p></div><span className="dash-section-count"><Translate text={"4 exam pathways"} /></span></div><div className="dash-exam-grid">{examGroups.map((group, index) => <article className="dash-card dash-exam-card" key={group.slug}><div className="dash-exam-top"><span className="dash-exam-number">0{index + 1}</span><ArrowDownRight size={17} /></div><h3><Translate text={group.name} /></h3><p>{group.subjects.length} <Translate text={"subjects to explore"} /></p><div className="dash-exam-subjects">{group.subjects.map((subject) => <div className="dash-exam-subject" key={subject.slug}><span><Translate text={subject.name} /></span><div><Link href={resourceHref("revision-notes", group, subject)} aria-label={`${group.name}: ${subject.resourceLabel} revision notes`}><Translate text={"Notes"} /></Link><Link href={resourceHref("past-papers", group, subject)} aria-label={`${group.name}: ${subject.resourceLabel} past papers`}><Translate text={"Papers"} /></Link></div></div>)}</div></article>)}</div><p className="dash-availability"><CircleHelp size={15} /> <Translate text={"Resource pages are available to explore; learning materials are being prepared."} /></p></section>
        <section className="dash-quick-section" aria-labelledby="quick-title"><div className="dash-section-title"><div><span className="dash-eyebrow"><Translate text={"PICK UP AND GO"} /></span><h2 id="quick-title"><Translate text={"Quick access"} /></h2></div></div><div className="dash-quick-grid"><Link className="dash-card dash-quick-link" href="/revision-notes"><span className="dash-quick-icon"><BookOpen size={19} /></span><span><strong><Translate text={"Revision Notes"} /></strong><small><Translate text={"Explore notes by subject"} /></small></span><ArrowRight size={17} /></Link><Link className="dash-card dash-quick-link" href="/past-papers"><span className="dash-quick-icon"><ClipboardList size={19} /></span><span><strong><Translate text={"Past Papers"} /></strong><small><Translate text={"Find your exam and subject"} /></small></span><ArrowRight size={17} /></Link><Link className="dash-card dash-quick-link" href="/"><span className="dash-quick-icon"><Compass size={19} /></span><span><strong>Themiteus prep</strong><small><Translate text={"Return to the main site"} /></small></span><ArrowRight size={17} /></Link></div></section>
        <footer className="dash-footer"><span>Themiteus prep</span><span><Translate text={"Thoughtful preparation, made accessible."} /></span></footer>
      </main>
    </div>
  </div>;
}
