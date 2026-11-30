"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Translate, useLanguage } from "../i18n/language";

const ease = [0.22, 1, 0.36, 1] as const;
const reveal: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease } },
};
const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// Match the landing page's word-by-word paragraph reveal.
const paragraph: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.035 } },
};
const paragraphWord: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.4, ease } },
};

function AnimatedParagraph({ text, className }: { text: string; className?: string }) {
  const { t } = useLanguage();
  const reducedMotion = useReducedMotion();
  const translated = t(text);
  const words = translated.split(" ");

  return <motion.p className={className} aria-label={translated} initial={reducedMotion ? false : "hidden"} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={paragraph}>
    {words.map((word, index) => <motion.span className="about-paragraph-word" aria-hidden="true" key={`${word}-${index}`} variants={paragraphWord}>{word}{index < words.length - 1 ? "\u00a0" : ""}</motion.span>)}
  </motion.p>;
}

export default function AboutContent() {
  const reducedMotion = useReducedMotion();
  const initial = reducedMotion ? false : "hidden";

  return <main id="main" className="about-page shell">
    <noscript><style>{`.about-reveal, .about-paragraph-word { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
    <motion.section className="about-intro" initial={initial} animate="visible" variants={stagger}>
      <motion.p className="about-eyebrow about-reveal" variants={reveal}><Translate text="About Us" /></motion.p>
      <motion.h1 className="about-reveal" variants={reveal}><Translate text="Three people. One shared vision." /></motion.h1>
      <motion.div className="about-intro-copy" variants={stagger}>
        <AnimatedParagraph text="We are a team of three people building Themiteus, a nonprofit startup founded on a simple belief: everyone deserves access to quality education, regardless of their background or circumstances." />
        <AnimatedParagraph text="Through Themiteus Prep, we want to make learning more accessible, help students prepare for their examinations, and give them the opportunity to reach their full potential." />
      </motion.div>
    </motion.section>

    <motion.section className="about-story about-section" aria-labelledby="about-story-title" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={stagger}>
      <motion.div className="about-section-heading about-reveal" variants={reveal}>
        <p className="about-eyebrow"><Translate text="Our name" /></p>
        <h2 id="about-story-title"><Translate text="The story behind our name" /></h2>
        <AnimatedParagraph text="The name Themiteus brings together two figures from Greek mythology: Themis and Prometheus." />
      </motion.div>

      <div className="about-figures">
        <motion.article className="about-figure about-reveal" variants={reveal}>
          <p className="about-figure-value"><Translate text="Equality and fairness" /></p>
          <h3><Translate text="Themis" /></h3>
          <AnimatedParagraph text="Themis represents justice and fairness. For us, she represents the belief that education should be equally accessible to everyone. Every student deserves the opportunity to learn, grow, and succeed." />
        </motion.article>
        <motion.article className="about-figure about-reveal" variants={reveal}>
          <p className="about-figure-value"><Translate text="Knowledge and progress" /></p>
          <h3><Translate text="Prometheus" /></h3>
          <AnimatedParagraph text="Prometheus brought fire to humanity. For us, that fire symbolises education, knowledge, and the opportunities they create." />
          <AnimatedParagraph text="Just as Prometheus shared fire with humanity, we want to share knowledge with those who seek it." />
        </motion.article>
      </div>

      <AnimatedParagraph className="about-story-closing" text="Together, these two ideas form Themiteus: a commitment to making education accessible to everyone." />
    </motion.section>

    <motion.section className="about-future about-section" aria-labelledby="about-future-title" initial={initial} whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={stagger}>
      <motion.div className="about-reveal" variants={reveal}><p className="about-eyebrow"><Translate text="Our journey" /></p><h2 id="about-future-title"><Translate text="Looking ahead" /></h2></motion.div>
      <motion.div className="about-future-copy" variants={stagger}>
        <AnimatedParagraph text="We are still at the beginning of our journey, but we have big hopes for the future." />
        <AnimatedParagraph text="We hope that one day, Themiteus Prep will become a widely recognised educational platform that students can rely on throughout their academic journeys." />
        <AnimatedParagraph text="Above all, we hope to make a meaningful difference in the lives of those who use it." />
      </motion.div>
    </motion.section>
  </main>;
}
