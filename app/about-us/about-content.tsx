"use client";

import { useLanguage, type Language } from "../i18n/language";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "framer-motion";
import { selectAboutSections, type AboutContentData, type AboutSection } from "./about-markdown";
import { InlineMarkdown } from "./inline-markdown";

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.08, margin: "0px 0px -120px 0px" },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
} as const;

function Copy({ paragraphs }: { paragraphs: string[] }) {
  return <>{paragraphs.map((text, index) => <motion.p className="about-reveal" {...reveal} key={index}><InlineMarkdown text={text} /></motion.p>)}</>;
}

function Heading({ section, id }: { section: AboutSection; id: string }) {
  return <div className="about-heading"><motion.p className="about-eyebrow about-reveal" {...reveal}><InlineMarkdown text={section.label} /></motion.p><h2 id={id}><InlineMarkdown text={section.title} /></h2><Copy paragraphs={section.paragraphs} /></div>;
}

function StatisticNumber({ title, progress, inView }: { title: string; progress: MotionValue<number>; inView: boolean }) {
  const digits = title.replace(/[,\s\u00a0\u202f]/g, "");
  const value = /^\d+$/.test(digits) ? Number(digits) : null;
  const separator = title.match(/[,\s\u00a0\u202f]/)?.[0] ?? ",";
  const display = useTransform(progress, latest => Math.round((value ?? 0) * latest).toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator));
  const movement = { initial: reveal.initial, animate: inView ? reveal.whileInView : reveal.initial, transition: reveal.transition };
  if (value === null) return <motion.h3 className="about-reveal" {...movement}><InlineMarkdown text={title} /></motion.h3>;
  return <motion.h3 className="about-reveal" {...movement} aria-label={title}><span className="about-stat-number"><span className="about-stat-reserve" aria-hidden="true">{title}</span><motion.span className="about-stat-animated" aria-hidden="true">{display}</motion.span></span></motion.h3>;
}

function Statistics({ section }: { section: AboutSection }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2, margin: "0px 0px -120px 0px" });
  const reducedMotion = useReducedMotion();
  const progress = useMotionValue(0);
  useEffect(() => {
    if (reducedMotion) { progress.set(1); return; }
    if (!inView) return;
    const animation = animate(progress, 1, { duration: 1.5, ease: [0.42, 0, 0.58, 1] });
    return () => animation.stop();
  }, [inView, progress, reducedMotion]);
  return <div className="about-statistics">
    <Heading section={section} id="stats-title" />
    <div className="about-stats-grid" ref={ref}>{section.items.map((item, index) => <article key={index}><StatisticNumber title={item.title} progress={progress} inView={inView} /><Copy paragraphs={item.paragraphs} /></article>)}</div>
  </div>;
}

type FounderOrder = "original" | "reversed";
const founderOrderKey = "themiteus-about-founder-order";

export function nextFounderOrder(storage: Pick<Storage, "getItem" | "setItem"> | null, random = Math.random): FounderOrder {
  let previous: string | null = null;
  try {
    previous = storage?.getItem(founderOrderKey) ?? null;
  } catch { /* Storage can be blocked by the browser. */ }
  const next = previous === "original" ? "reversed" : previous === "reversed" ? "original" : random() < 0.5 ? "original" : "reversed";
  try { storage?.setItem(founderOrderKey, next); } catch { /* Keep a consistent order for this visit. */ }
  return next;
}

export default function AboutContent({ content }: { content: Record<Language, AboutContentData> }) {
  const { language } = useLanguage();
  const { intro, story, challenge, stats, solution, mission, name, team, journey } = selectAboutSections(content[language]);
  const [founderOrder, setFounderOrder] = useState<FounderOrder | null>(null);
  const orderInitialized = useRef(false);
  useEffect(() => {
    if (orderInitialized.current) return;
    orderInitialized.current = true;
    let storage: Storage | null = null;
    try { storage = window.localStorage; } catch { /* Storage can be unavailable. */ }
    setFounderOrder(nextFounderOrder(storage));
  }, []);
  const orderedTeam = founderOrder === "reversed" ? [...team.items].reverse() : team.items;
  const renderIntro = (order: FounderOrder) => intro.paragraphs.map((text, index) => {
    const founders = order === "reversed" ? [...team.items].reverse() : team.items;
    const orderedText = text.replaceAll("{{founder1}}", founders[0].title).replaceAll("{{founder2}}", founders[1].title);
    return <motion.p className="about-reveal" {...reveal} key={index}><InlineMarkdown text={orderedText} /></motion.p>;
  });
  return <main id="main" className="about-page shell">
    <noscript><style>{`.about-order-pending, .about-stat-reserve { visibility: visible !important; } .about-stat-animated { display: none; } .about-reveal { opacity: 1 !important; transform: none !important; }`}</style></noscript>
    <motion.section className="about-hero about-reveal" {...reveal}>
      <motion.p className="about-eyebrow about-reveal" {...reveal}><InlineMarkdown text={intro.label} /></motion.p>
      <h1><InlineMarkdown text={intro.title} /></h1>
      <div className={`about-hero-copy about-intro-orders${founderOrder === null ? " about-order-pending" : ""}`}>
        {(["original", "reversed"] as const).map(order => <div className="about-intro-variant" aria-hidden={order !== (founderOrder ?? "original")} key={order}>{renderIntro(order)}</div>)}
      </div>
    </motion.section>
    <motion.section className="about-section about-story about-reveal" {...reveal} aria-labelledby="story-title">
      <Heading section={{ ...story, paragraphs: [] }} id="story-title" />
      <div className="about-story-copy"><Copy paragraphs={story.paragraphs} /></div>
    </motion.section>
    <motion.section className="about-section about-reveal" {...reveal} aria-labelledby="challenge-title">
      <Statistics section={stats} />
      <Heading section={challenge} id="challenge-title" />
      <div className="about-problems">{challenge.items.map((item, index) => <article key={index}><span className="about-number">0{index + 1}</span><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></article>)}</div>
    </motion.section>
    <motion.section className="about-section about-reveal" {...reveal} aria-labelledby="solution-title">
      <Heading section={solution} id="solution-title" />
      <div className="about-stages">{solution.items.map((item, index) => <article key={index}><span className="about-stage-number">0{index + 1}</span><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></article>)}</div>
    </motion.section>
    <motion.section className="about-section about-mission about-reveal" {...reveal} aria-labelledby="mission-title">
      <Heading section={mission} id="mission-title" />
      <div className="about-objectives">{mission.items.map((item, index) => <article key={index}><span className="about-number">0{index + 1}</span><div><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></div></article>)}</div>
    </motion.section>
    <motion.section className="about-section about-reveal" {...reveal} aria-labelledby="name-title">
      <Heading section={name} id="name-title" />
      <div className="about-figures">{name.items.map((item, index) => <article key={index}><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></article>)}</div>
    </motion.section>
    <motion.section className="about-section about-reveal" {...reveal} aria-labelledby="team-title">
      <Heading section={team} id="team-title" />
      <div className={`about-team${founderOrder === null ? " about-order-pending" : ""}`}>{orderedTeam.map(item => <article key={item.title}><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></article>)}</div>
    </motion.section>
    <motion.section className="about-section about-journey about-reveal" {...reveal} aria-labelledby="journey-title">
      <Heading section={journey} id="journey-title" />
      <div className="about-timeline">{journey.items.map((item, index) => <article key={index}><h3><InlineMarkdown text={item.title} /></h3><Copy paragraphs={item.paragraphs} /></article>)}</div>
    </motion.section>
  </main>;
}
