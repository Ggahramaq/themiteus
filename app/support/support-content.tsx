"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLanguage } from "../i18n/language";
import { supportCopy, supportStoryAddition } from "./support-copy";
import WhyDonateWidget from "./whydonate-widget";

const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: .55, ease: [0.22, 1, 0.36, 1] } },
};

export default function SupportContent() {
  const { language } = useLanguage();
  const t = supportCopy[language];
  const reduced = useReducedMotion();
  const animation = reduced ? {} : { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: .08 }, variants: reveal } as const;

  return <main id="main" className="support-page shell">
    <header className="support-hero">
      <motion.p className="support-eyebrow" {...animation}>{t.eyebrow}</motion.p>
      <motion.h1 {...animation}>{t.heroStart}<span>{t.heroAccent}</span></motion.h1>
      <motion.p className="support-hero-description" {...animation}>{t.heroText}</motion.p>
    </header>
    <section className="support-donation" aria-labelledby="support-story-title">
      <motion.div className="support-story" {...animation}><h2 id="support-story-title">{t.storyTitle}</h2>{[...t.story, ...supportStoryAddition[language]].map((paragraph, index) => <p key={index}>{paragraph}</p>)}</motion.div>
      <aside className="support-donation-aside" id="support-donation" aria-labelledby="support-donate-title"><h2 id="support-donate-title">{t.donate}</h2><WhyDonateWidget kind="donation" title={t.donationTitle} loading={t.loading} unavailable={t.donationUnavailable} /><p className="support-voluntary">{t.voluntary}</p></aside>
    </section>
    <motion.section className="support-section" aria-labelledby="support-impact-title" {...animation}>
      <div className="support-section-heading"><p className="support-eyebrow">{t.impactEyebrow}</p><h2 id="support-impact-title">{t.impactTitle}</h2><p>{t.impactIntro}</p></div>
      <div className="support-impact-grid">{t.impact.map((item, index) => <article key={index}><span className="support-number">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div>
    </motion.section>
    <section className="support-section support-supporters" aria-labelledby="support-supporters-title">
      <motion.div className="support-section-heading" {...animation}><p className="support-eyebrow">{t.supportersEyebrow}</p><h2 id="support-supporters-title">{t.supportersTitle}</h2><p>{t.supportersIntro}</p></motion.div>
      <WhyDonateWidget kind="donors" title={t.donorsTitle} loading={t.loading} unavailable={t.donorsUnavailable} />
    </section>
    <motion.section className="support-section support-transparency" aria-labelledby="support-transparency-title" {...animation}>
      <h2 id="support-transparency-title">{t.transparency}</h2><div>{t.transparencyText.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
    </motion.section>
    <motion.section className="support-section support-closing" aria-labelledby="support-closing-title" {...animation}>
      <div><h2 id="support-closing-title">{t.closingTitle}</h2>{t.closing.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<p className="support-closing-statement">{t.closingStatement}</p><p className="support-founders">{t.founders}<span>{t.founderRole}</span></p><Link href="/about-us" className="support-about-link">{t.about} <span aria-hidden="true">→</span></Link></div>
    </motion.section>
  </main>;
}
