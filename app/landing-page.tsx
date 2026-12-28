"use client";

import { Translate, useLanguage } from "./i18n/language";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ArrowRight, CircleCheck } from "lucide-react";
import { motion } from "framer-motion";
import SiteHeader from "./site-header";
import ResourceStatisticsStrip from "./resource-statistics-strip";
import ExamSelection from "./exam-selection";
import ResourceShowcase from "./resource-showcase";
import EducationalJourney from "./educational-journey";
import EducatorTestimonials from "./educator-testimonials";
import MissionSection from "./mission-section";
import FrequentlyAskedQuestions from "./frequently-asked-questions";
import FinalCallToAction from "./final-call-to-action";
import type { ResourceStatistics } from "./resource-statistics";
import "./hero.css";
import "./landing-footer.css";

const subscribeToYear = () => () => {};
const getCurrentYear = () => new Date().getFullYear();
const getServerYear = () => null;

type BrandLogoProps = {
  className?: string;
  preload?: boolean;
  darkVariant?: boolean;
  lightOnDark?: boolean;
};

function BrandLogo({ className = "", preload = false, darkVariant = false, lightOnDark = false }: BrandLogoProps) {
  return <a className={`brand-logo ${darkVariant ? "brand-logo-themed" : ""} ${className}`} href="#top" aria-label="Themiteus prep home">
    <Image
      className={darkVariant ? "brand-logo-light" : undefined}
      src={lightOnDark ? "/assets/themiteus-prep-logo-dark.png" : "/assets/themiteus-prep-logo.png"}
      alt=""
      width={2172}
      height={724}
      sizes="(max-width: 580px) 142px, 164px"
      preload={preload}
      suppressHydrationWarning
    />
    {darkVariant && <Image
      className="brand-logo-dark"
      src="/assets/themiteus-prep-logo-dark.png"
      alt=""
      width={2172}
      height={724}
      sizes="(max-width: 580px) 142px, 164px"
      preload={preload}
      suppressHydrationWarning
    />}
  </a>;
}

export default function Home({ statistics }: { statistics: ResourceStatistics }) {
  const { t } = useLanguage();
  const copyrightYear = useSyncExternalStore(subscribeToYear, getCurrentYear, getServerYear);
  return <div id="top" className="landing-page">
    <SiteHeader />
    <main id="main">
      <section className="hero hero-redesign">
        <div className="shell hero-redesign-inner">
          <motion.p className="hero-redesign-label hero-enter hero-enter-label">DİM · CAMBRIDGE IGCSE · DIGITAL SAT · PERSONALIZED PREPARATION · UNIVERSITY MATCHER </motion.p>
          <h1 className="hero-redesign-title"><motion.span className="hero-title-word hero-enter hero-enter-first">{t("Prepare.")}</motion.span>{" "}<motion.span className="hero-title-word hero-enter hero-enter-second">{t("Advance.")}</motion.span>{" "}<motion.span className="hero-title-word hero-title-accent hero-enter hero-enter-third">{t("Achieve.")}</motion.span></h1>
          <motion.p className="hero-redesign-subtitle hero-enter hero-enter-subtitle"><Translate text="From structured exam preparation to successful university admissions" /></motion.p>
          <motion.p className="hero-redesign-description hero-enter hero-enter-description"><Translate text="Students spend countless hours preparing for exams that could shape their future. Yet many still struggle to understand what to focus on and what examiners expect from their answers.

            That’s why we’re building THEMITEUS Prep, a free educational platform that brings together syllabus-aligned revision notes, topic-based past paper questions and intelligent exam tools.

            Our mission is to help students achieve their academic ambitions with less pressure and more time for the things they love." /></motion.p>
          <motion.div className="hero-redesign-actions hero-enter hero-enter-actions">
            <Link className="hero-redesign-button hero-redesign-primary" href="/#exams"><Translate text="Start preparing for free" /><ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="hero-redesign-button hero-redesign-secondary" href="/revision-notes"><Translate text="Explore resources" /></Link>
          </motion.div>
          <motion.ul className="hero-redesign-trust hero-enter hero-enter-trust">{["Syllabus-based resources", "All materials are free", "Built by students in Azerbaijan"].map(item => <li key={item}><CircleCheck size={16} aria-hidden="true" /><Translate text={item} /></li>)}</motion.ul>
        </div>
      </section>
      <ResourceStatisticsStrip statistics={statistics} />
      <ExamSelection />
      <ResourceShowcase />
      <EducationalJourney />
      <EducatorTestimonials />
      <MissionSection />
      <FrequentlyAskedQuestions />
      <FinalCallToAction />
    </main>
    <footer className="site-footer landing-footer">
      <div className="shell landing-footer-main">
        <div className="landing-footer-brand"><BrandLogo darkVariant /><p><Translate text="Prepare." /> <Translate text="Advance." /> <Translate text="Achieve." /></p></div>
        <div className="landing-footer-columns">
          <div><h2><Translate text="Examinations" /></h2><Link href="/revision-notes#directory-revision-notes-dim"><Translate text="DİM Year 9" /></Link><Link href="/revision-notes#directory-revision-notes-igcse">Cambridge IGCSE</Link></div>
          <div><h2><Translate text="Resources" /></h2><Link href="/revision-notes"><Translate text="Revision Notes" /></Link><Link href="/past-papers"><Translate text="Past Papers" /></Link><Link href="/past-papers"><Translate text="Mark Schemes" /></Link><a href="#sample"><Translate text="Exam Tools" /></a></div>
          <div><h2>Themiteus</h2><Link href="/about-us"><Translate text="About Us" /></Link><a href="#mission"><Translate text="Our mission" /></a><Link href="/support"><Translate text="Support" /></Link></div>
          <div><h2><Translate text="Legal" /></h2><a href="#faq"><Translate text="Copyright and Attribution" /></a></div>
        </div>
      </div>
      <div className="shell landing-footer-bottom"><p><Translate text="Themiteus Prep is an independent educational initiative. It is not affiliated with any examination authority and does not claim ownership of third-party educational materials." /></p><span>© {copyrightYear} Themiteus Prep</span></div>
    </footer>
  </div>;
}
