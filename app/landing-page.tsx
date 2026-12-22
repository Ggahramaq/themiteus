"use client";

import { Translate, useLanguage } from "./i18n/language";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { useState } from "react";
import { motion, type Variants } from "framer-motion";
import SiteHeader from "./site-header";
import ResourceStatisticsStrip from "./resource-statistics-strip";
import ExamSelection from "./exam-selection";
import ResourceShowcase from "./resource-showcase";
import EducationalJourney from "./educational-journey";
import type { ResourceStatistics } from "./resource-statistics";
import "./hero.css";

const MotionLink = motion.create(Link);
const heroEase = [0.22, 1, 0.36, 1] as const;
const heroSummaryStartDelay = 0.8 / 1.7;
const sectionSummaryStartDelay = 0.1;
const paragraphWordStagger = 0.035;
const paragraphWordDuration = 0.4;
const examSummary = "University preparation begins long before the final exam. Themiteus Prep is designed to guide students from Grade 8 through Grade 11 with structured learning, examination practice, and a clear path towards higher education.";
const missionLabel = "Why Themiteus Prep exists";
const missionHeading = "Your future should not depend on what you can afford.";
const missionSummary = "We believe every student in Azerbaijan deserves the opportunity to pursue higher education, regardless of their financial circumstances or where they live. Themiteus Prep is being built to make quality exam preparation more accessible and give students a clearer, more structured path from school to university.";
const missionLink = "Discover our mission";
const faqLabel = "Questions, answered";
const faqHeading = "Get to know Themiteus Prep.";
const finalLabel = "Your future starts with a plan";
const finalHeading = "Your journey to university starts here.";
const finalSummary = "Whether you are in Grade 8 or preparing for your final examinations, take the next step with structured revision notes, past papers, and a clearer approach to exam preparation. Build your knowledge today and prepare for the opportunities ahead.";
const finalHeadingStagger = 0.075;
const finalHeadingDuration = 0.55;
const finalSummaryDelay = ((finalHeading.split(" ").length - 1) * finalHeadingStagger + finalHeadingDuration) / 2;
const finalButtonDelay = finalSummaryDelay + ((finalSummary.split(" ").length - 1) * paragraphWordStagger + paragraphWordDuration) / 2;
const sectionRightStartDelay = sectionSummaryStartDelay + (examSummary.split(" ").length - 1) * paragraphWordStagger + paragraphWordDuration - 0.2;
const missionRightStartDelay = sectionRightStartDelay - 0.55;

const heroHeadingContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const heroHeadingWordVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)", y: 16 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.7, ease: heroEase } },
};




const missionSummaryContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: missionRightStartDelay, staggerChildren: paragraphWordStagger } },
};

const heroSummaryWordVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: paragraphWordDuration, ease: heroEase } },
};

const sectionHeadingContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: paragraphWordStagger } },
};

const finalHeadingContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: finalHeadingStagger } },
};

const finalHeadingWordVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 13 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: finalHeadingDuration, ease: heroEase } },
};

const finalSummaryContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: finalSummaryDelay, staggerChildren: paragraphWordStagger } },
};

const finalButtonVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 14 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { delay: finalButtonDelay, duration: 0.6, ease: heroEase } },
};






const missionLinkVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: missionRightStartDelay + missionSummary.split(" ").length * paragraphWordStagger, staggerChildren: paragraphWordStagger } },
};




const faqListVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: heroSummaryStartDelay, staggerChildren: 0.12 } },
};

const faqRowVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 14 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { duration: 0.6, ease: heroEase } },
};

function RevealWords({ text, variants }: { text: string; variants: Variants }) {
  const words = text.split(" ");
  return words.map((word, index) => <motion.span className="feature-reveal-word" aria-hidden="true" key={`${word}-${index}`} variants={variants}>{word}{index < words.length - 1 ? "\u00a0" : ""}</motion.span>);
}


const faqs = [
  {
    question: "What is Themiteus Prep?",
    answer: "Themiteus Prep is an educational initiative designed to help students in Azerbaijan prepare for important examinations and pursue higher education. We connect structured revision notes, examination practice, and learning from mistakes into a clear preparation pathway.",
  },
  {
    question: "Who is Themiteus Prep designed for?",
    answer: "Our primary audience is students from Grades 8 to 11, particularly those preparing for DİM examinations in Azerbaijan. We also support students preparing for international examinations such as Cambridge IGCSE and the Digital SAT.\n\nOur mission is to make quality preparation more accessible to students from all regions and financial backgrounds.",
  },
  {
    question: "Why should I start preparing from Grade 8?",
    answer: "Starting early gives you more time to strengthen your academic foundations, identify weaknesses, and develop effective study habits. Rather than leaving everything until the final year, you can build your knowledge progressively and approach important examinations with greater confidence.",
  },
  {
    question: "How does the Themiteus Prep learning system work?",
    answer: "Our approach follows five connected stages: Learn, Understand, Practise, Correct your errors, and Improve.\n\nStudents begin with structured revision notes, apply their knowledge through examination questions, compare their answers with marking schemes where available, and revisit challenging topics to reinforce their understanding.",
  },
  {
    question: "Is Themiteus Prep free?",
    answer: "Our core revision notes are intended to remain freely accessible. We believe that a student's financial circumstances should not prevent them from accessing quality educational resources.\n\nAdditional advanced assessments and optional preparation resources may be introduced in the future to support the platform's sustainability.",
  },
  {
    question: "Will Themiteus Prep help me choose a university?",
    answer: "Our long-term vision extends beyond examination preparation. We aim to introduce personalised academic and university planning tools that help students explore suitable universities, career opportunities, and educational pathways based on their interests, goals, and circumstances.\n\nThese features are part of our planned development.",
  },
  {
    question: "Which examinations does Themiteus Prep support?",
    answer: "Our platform focuses on DİM examinations in Azerbaijan while also developing preparation resources for Cambridge IGCSE and the Digital SAT.\n\nSubject coverage and available resources will continue to expand as the platform develops.",
  },
  {
    question: "Is Themiteus Prep affiliated with examination boards, and who owns the educational materials?",
    answer: [
      "Themiteus Prep is a fully independent educational initiative. We are not affiliated with, endorsed by, sponsored by, authorised by, partnered with, or officially associated with the State Examination Centre of Azerbaijan (DİM), Cambridge International Education, the College Board, or any other examination authority.",
      "All third-party examination papers, mark schemes, syllabuses, examination questions, textbooks, and other copyrighted educational materials remain the intellectual property of their respective copyright holders. Themiteus Prep does not claim ownership, authorship, or exclusive rights over these materials, nor do we present them as our own original work.",
      "References to examination names, qualifications, and examination authorities are made solely to identify the examinations for which students are preparing. Such references do not imply any official relationship, approval, endorsement, or sponsorship.",
      "Our independently developed revision notes, explanations, practice questions, and educational tools are unofficial supplementary learning resources. They should not be interpreted as official publications or approved materials issued by any examination authority.",
      "Where third-party resources are referenced or linked, their original ownership and applicable intellectual property rights remain unaffected. Access to a resource through our platform does not constitute a transfer of ownership or permission to reproduce, redistribute, or commercially exploit that material.",
      "We encourage students to consult the relevant examination authorities for official, accurate, and up-to-date examination information.",
      "Themiteus Prep respects intellectual property rights. If a copyright holder believes that any material has been used or referenced inappropriately, they are encouraged to contact us so that we can investigate the matter and take appropriate action, including correcting attribution, restricting access, or removing the relevant content where necessary.",
    ],
  },
];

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

function Faqs() {
  const { t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return <motion.section className="faq-section shell" id="faq" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}>
    <noscript><style>{`.feature-reveal-word, .faq-reveal-row { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
    <div className="faq-intro">
      <motion.p className="section-label" aria-label={t(faqLabel)} variants={heroHeadingContainerVariants}><RevealWords text={t(faqLabel)} variants={heroHeadingWordVariants} /></motion.p>
      <motion.h2 aria-label={t(faqHeading)} variants={heroHeadingContainerVariants}><RevealWords text={t(faqHeading)} variants={heroHeadingWordVariants} /></motion.h2>
    </div>
    <motion.div className="faq-list" variants={faqListVariants}>
      {faqs.map((item, index) => <motion.article className="faq-item faq-reveal-row" key={item.question} variants={faqRowVariants}>
        <h3><button type="button" aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}><span>{t(item.question)}</span><i aria-hidden="true">{openFaq === index ? "−" : "+"}</i></button></h3>
        <div id={`faq-answer-${index}`} className={openFaq === index ? "faq-answer faq-answer-open" : "faq-answer"} aria-hidden={openFaq !== index}><p>{Array.isArray(item.answer) ? item.answer.map((paragraph) => t(paragraph)).join("\n\n") : t(item.answer)}</p></div>
      </motion.article>)}
    </motion.div>
  </motion.section>;
}

export default function Home({ statistics }: { statistics: ResourceStatistics }) {
  const { t } = useLanguage();
  return <div id="top" className="landing-page">
    <SiteHeader />
    <main id="main">
      <section className="hero hero-redesign">
        <div className="shell hero-redesign-inner">
          <motion.p className="hero-redesign-label hero-enter hero-enter-label">DİM · CAMBRIDGE IGCSE · DIGITAL SAT</motion.p>
          <h1 className="hero-redesign-title"><motion.span className="hero-title-word hero-enter hero-enter-first">{t("Prepare.")}</motion.span>{" "}<motion.span className="hero-title-word hero-enter hero-enter-second">{t("Advance.")}</motion.span>{" "}<motion.span className="hero-title-word hero-title-accent hero-enter hero-enter-third">{t("Achieve.")}</motion.span></h1>
          <motion.p className="hero-redesign-subtitle hero-enter hero-enter-subtitle"><Translate text="From your next exam to your next chapter." /></motion.p>
          <motion.p className="hero-redesign-description hero-enter hero-enter-description"><Translate text="Build your knowledge, prepare with confidence and take the next step towards your ambitions. Accessible revision notes, past papers and practical exam tools, all in one place." /></motion.p>
          <motion.div className="hero-redesign-actions hero-enter hero-enter-actions">
            <Link className="hero-redesign-button hero-redesign-primary" href="/#exams"><Translate text="Start preparing for free" /><ArrowRight size={17} aria-hidden="true" /></Link>
            <Link className="hero-redesign-button hero-redesign-secondary" href="/revision-notes"><Translate text="Explore resources" /></Link>
          </motion.div>
          <motion.ul className="hero-redesign-trust hero-enter hero-enter-trust">{["Syllabus-aligned resources", "Free core materials", "Built by students"].map(item => <li key={item}><CircleCheck size={16} aria-hidden="true" /><Translate text={item} /></li>)}</motion.ul>
        </div>
      </section>
      <ResourceStatisticsStrip statistics={statistics} />
      <ExamSelection />
      <ResourceShowcase />
      <EducationalJourney />
      <motion.section className="mission-section" id="mission" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}>
        <noscript><style>{`.feature-reveal-word { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
        <div className="shell mission-layout">
          <div>
            <motion.p className="section-label" aria-label={t(missionLabel)} variants={sectionHeadingContainerVariants}><RevealWords text={t(missionLabel)} variants={heroSummaryWordVariants} /></motion.p>
            <motion.h2 aria-label={t(missionHeading)} variants={sectionHeadingContainerVariants}><RevealWords text={t(missionHeading)} variants={heroSummaryWordVariants} /></motion.h2>
          </div>
          <div>
            <motion.p aria-label={t(missionSummary)} variants={missionSummaryContainerVariants}><RevealWords text={t(missionSummary)} variants={heroSummaryWordVariants} /></motion.p>
            <MotionLink className="text-link" href="/about-us" aria-label={t(missionLink)} variants={missionLinkVariants}><RevealWords text={t(missionLink)} variants={heroSummaryWordVariants} /></MotionLink>
          </div>
        </div>
      </motion.section>
      <Faqs />
      <motion.section className="final-cta" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}>
        <noscript><style>{`.feature-reveal-word, .final-cta-button-reveal { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
        <div className="shell">
          <motion.p className="section-label" aria-label={t(finalLabel)} variants={finalHeadingContainerVariants}><RevealWords text={t(finalLabel)} variants={finalHeadingWordVariants} /></motion.p>
          <motion.h2 aria-label={t(finalHeading)} variants={finalHeadingContainerVariants}><RevealWords text={t(finalHeading)} variants={finalHeadingWordVariants} /></motion.h2>
          <motion.p aria-label={t(finalSummary)} variants={finalSummaryContainerVariants}><RevealWords text={t(finalSummary)} variants={heroSummaryWordVariants} /></motion.p>
          <div className="final-cta-actions">
            <MotionLink className="button button-primary final-cta-button-reveal" href="/revision-notes" variants={finalButtonVariants}><Translate text="Start preparing" /></MotionLink>
            <MotionLink className="button final-cta-secondary final-cta-button-reveal" href="/past-papers" variants={finalButtonVariants}><Translate text="Explore past papers" /></MotionLink>
          </div>
        </div>
      </motion.section>
    </main>
    <footer className="site-footer"><div className="shell footer-main"><div className="footer-brand"><BrandLogo darkVariant /><p><Translate text={"Thoughtful preparation for the exams that matter."} /></p></div><div className="footer-links"><div><h2><Translate text={"Preparation"} /></h2><a href="#exams">DIM</a><a href="#exams">IGCSE</a><a href="#exams">Digital SAT</a></div><div><h2><Translate text={"Platform"} /></h2><a href="#sample"><Translate text={"Try a question"} /></a><a href="#journey"><Translate text={"How it works"} /></a><a href="#faq"><Translate text={"Questions"} /></a></div><div><h2><Translate text={"About"} /></h2><a href="#mission"><Translate text={"Our mission"} /></a><a href="#top">Themiteus prep</a></div></div></div><div className="shell footer-bottom"><span>© Themiteus prep</span><a href="#top"><Translate text={"Back to top"} /></a></div></footer>
  </div>;
}
