"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { subjects } from "./subjects";
import ThemeToggle from "./theme-toggle";

function SubjectLinks({ onNavigate }: { onNavigate: () => void }) {
  return <div className="subject-grid">
    {subjects.map((subject) => <section className="subject-column" key={subject.slug}>
      <h2>{subject.name}</h2>
      <Link href={`/revision-notes/${subject.slug}`} onClick={onNavigate}>{subject.name} Revision Notes</Link>
      <Link href={`/past-papers/${subject.slug}`} onClick={onNavigate}>{subject.name} Past Papers</Link>
    </section>)}
  </div>;
}

export default function SiteHeader() {
  const [examsOpen, setExamsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const examsRef = useRef<HTMLButtonElement>(null);
  const mobileRef = useRef<HTMLButtonElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!examsOpen && !mobileOpen) return;
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Element;
      if (target.closest(".theme-toggle, .exams-trigger, .exams-menu, .menu-toggle, .mobile-nav")) return;
      setExamsOpen(false);
      setMobileOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      event.preventDefault();
      if (examsOpen) {
        setExamsOpen(false);
        examsRef.current?.focus();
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
  }, [examsOpen, mobileOpen]);

  function closeMenus() {
    setExamsOpen(false);
    setMobileOpen(false);
  }

  return <header className="site-header">
    <div className="shell header-inner">
      <Link className="brand-logo brand-logo-themed" href="/" aria-label="Themiteus prep home" onClick={closeMenus}>
        <Image className="brand-logo-light" src="/assets/themiteus-prep-logo.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, 164px" preload suppressHydrationWarning />
        <Image className="brand-logo-dark" src="/assets/themiteus-prep-logo-dark.png" alt="" width={2172} height={724} sizes="(max-width: 580px) 142px, 164px" suppressHydrationWarning />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <Link href="/revision-notes" onClick={closeMenus}>Revision Notes</Link>
        <Link href="/past-papers" onClick={closeMenus}>Past Papers</Link>
        <button ref={examsRef} className="exams-trigger" type="button" aria-expanded={examsOpen} aria-controls="exams-menu" onClick={() => setExamsOpen((open) => !open)}>
          Exams <ChevronDown size={14} aria-hidden="true" className={examsOpen ? "chevron-open" : ""} />
        </button>
      </nav>
      <AnimatePresence initial={false}>
        {examsOpen && <motion.nav id="exams-menu" className="exams-menu" aria-label="Exam subjects"
          initial={reducedMotion ? false : { opacity: 0, y: -8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6, filter: "blur(3px)", transition: { duration: 0.16 } }}
          transition={{ duration: reducedMotion ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}>
          <SubjectLinks onNavigate={closeMenus} />
        </motion.nav>}
      </AnimatePresence>
      <div className="header-controls"><ThemeToggle /><Link className="header-action" href="/#sample" onClick={closeMenus}>Try a question</Link><button ref={mobileRef} className="menu-toggle" type="button" aria-controls="mobile-nav" aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}>{mobileOpen ? "Close" : "Menu"}</button></div>
    </div>
    <nav className="mobile-nav" id="mobile-nav" hidden={!mobileOpen} aria-label="Mobile navigation">
      <Link href="/revision-notes" onClick={closeMenus}>Revision Notes</Link>
      <Link href="/past-papers" onClick={closeMenus}>Past Papers</Link>
      <div className="mobile-exams-label">Exams</div>
      <SubjectLinks onNavigate={closeMenus} />
      <Link className="mobile-sample-link" href="/#sample" onClick={closeMenus}>Try a question</Link>
    </nav>
  </header>;
}
