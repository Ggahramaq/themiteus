"use client";

import { Translate, useLanguage } from "./i18n/language";

import Image from "next/image";
import Link from "next/link";
import { createElement, Fragment, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, type Variants } from "framer-motion";
import SiteHeader from "./site-header";
import JourneyVisual, { type JourneyStage } from "./journey-visual";
import { useIsDarkTheme } from "./theme-toggle";

const MotionLink = motion.create(Link);
const heroEase = [0.22, 1, 0.36, 1] as const;
const heroSummary = "A more deliberate way to prepare for the exams ahead, starting with a question you can try right now.";
const principlePhrases = ["Practice sample", "Step-by-step reasoning", "Preparation with purpose"];
const telescopingExpression = "[1/2 × 5] + [1/5 × 8] + [1/8 × 11] + [1/11 × 14] + [1/14 × 17]";
const principlePhraseWordOffsets = principlePhrases.map((_, index) => principlePhrases.slice(0, index).join(" ").split(" ").filter(Boolean).length);
const heroSummaryStartDelay = 0.8 / 1.7;
const sectionSummaryStartDelay = 0.1;
const heroActionsStartDelay = heroSummaryStartDelay * 2;
const principleStartDelay = heroActionsStartDelay + 0.1;
const paragraphWordStagger = 0.035;
const paragraphWordDuration = 0.4;
const featureLabel = "A smarter approach to exam preparation";
const featureHeadingFirst = "Practise with purpose.";
const featureHeadingSecond = "Improve with every attempt.";
const featureHeading = "Practise with purpose. Improve with every attempt.";
const featureSummary = "Once you understand a topic, put your knowledge into practice with past paper questions. Compare your answers with official marking schemes where available, understand the reasoning behind each solution, and learn from your mistakes. Revisit challenging questions to reinforce your knowledge and build exam confidence.";
const featureLink = "Explore past papers";
const featureSummaryWords = featureSummary.split(" ");
const examLabel = "Your journey to higher education";
const examHeading = "From Grade 8 to university.";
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

const heroSummaryContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: heroSummaryStartDelay, staggerChildren: paragraphWordStagger } },
};

const sectionSummaryContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: sectionSummaryStartDelay, staggerChildren: paragraphWordStagger } },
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

const heroActionsVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 14 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { delay: heroActionsStartDelay, duration: 0.6, ease: heroEase } },
};

const principlePhraseVariants: Variants = {
  hidden: { opacity: 1 },
  visible: (wordOffset: number) => ({ opacity: 1, transition: { delayChildren: principleStartDelay + wordOffset * paragraphWordStagger, staggerChildren: paragraphWordStagger } }),
};

const featureLinkVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: sectionSummaryStartDelay + featureSummaryWords.length * paragraphWordStagger, staggerChildren: paragraphWordStagger } },
};

const missionLinkVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { delayChildren: missionRightStartDelay + missionSummary.split(" ").length * paragraphWordStagger, staggerChildren: paragraphWordStagger } },
};

const featureProductVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { delay: sectionRightStartDelay, duration: 0.4, ease: heroEase } },
};

const examPathsVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(6px)", y: 10 },
  visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { delay: sectionRightStartDelay, duration: 0.4, ease: heroEase } },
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

function ExamActions() {
  return <div className="exam-actions">
    <Link className="exam-action exam-action-primary" href="/revision-notes"><Translate text={"See revision notes"} /></Link>
    <Link className="exam-action exam-action-secondary" href="/past-papers"><Translate text={"See past papers"} /></Link>
  </div>;
}

type Question = {
  topic: string;
  prompt: string;
  expression: string;
  options: string[];
  answer: number;
  steps: { title: string; text?: string; after?: string; expressions: string[]; notes?: string[] }[];
};

const questions: Question[] = [
  {
    topic: "Fractions and telescoping sums",
    prompt: "Calculate the following expression:",
    expression: telescopingExpression,
    options: ["[1/34]", "[5/34]", "[3/34]", "[7/34]", "[9/34]"],
    answer: 1,
    steps: [
      {
        title: "Recognise the pattern",
        text: "The difference between the two factors in each denominator is always 3. We can therefore use this identity:",
        expressions: ["[1/n(n + 3)] = [1/3] × ([1/n] − [1/n + 3])"],
      },
      {
        title: "Rewrite the fractions",
        text: "Apply this identity to each term:",
        expressions: ["[1/3] × [ ([1/2] − [1/5]) + ([1/5] − [1/8]) + ([1/8] − [1/11]) + ([1/11] − [1/14]) + ([1/14] − [1/17]) ]"],
      },
      {
        title: "Cancel the intermediate terms",
        text: "The positive and negative intermediate fractions cancel. This is known as a telescoping sum. Only the first and last fractions remain:",
        expressions: ["[1/3] × ([1/2] − [1/17])"],
      },
      {
        title: "Simplify the remaining expression",
        expressions: ["[1/3] × ([17/34] − [2/34])", "[1/3] × [15/34]", "box:[5/34]"],
        notes: ["Find a common denominator:", "Subtract the fractions:", "Simplify:"],
      },
    ],
  },
  {
    topic: "Remainders and divisibility",
    prompt: "Find the remainder when a is divided by 20:",
    expression: "a = 7 × 8 × 9 × 10 + 3 × 4 × 5 × 6 + 59",
    options: ["9", "11", "19", "15"],
    answer: 2,
    steps: [
      {
        title: "Check the first product",
        text: "The first product is divisible by 20, so its remainder is 0.",
        expressions: ["7 × 8 × 9 × 10 = 5040 = 20 × 252"],
      },
      {
        title: "Check the second product",
        text: "The second product is also divisible by 20, so its remainder is 0.",
        expressions: ["3 × 4 × 5 × 6 = 360 = 20 × 18"],
      },
      {
        title: "Find the remainder of 59",
        expressions: ["59 = 20 × 2 + 19"],
        after: "The remainder is 19.",
      },
      {
        title: "Combine the remainders",
        text: "The two products add no remainder, so the remainder of a is 19.",
        expressions: ["box:a ≡ 19 (mod 20)"],
      },
    ],
  },
];

const journey = [
  { id: "learn" as const, number: "01", title: "Learn", description: "Build your knowledge with clear revision notes." },
  { id: "understand" as const, number: "02", title: "Understand", description: "Explore the concepts and reasoning behind what you learn." },
  { id: "practice" as const, number: "03", title: "Practise", description: "Apply your knowledge to exam questions and check your answers against the marking scheme." },
  { id: "review" as const, number: "04", title: "Correct your errors", description: "Identify your mistakes, understand why they happened, and learn how to avoid them." },
  { id: "improve" as const, number: "05", title: "Improve", description: "Turn every attempt into better understanding and stronger exam performance." },
];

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

function formulaLabel(expression: string) {
  return expression.replace(/^box:/, "").replace(/\[([^\[\]/]+)\/([^\[\]/]+)\]/g, "$1 over $2");
}

function Formula({ expression }: { expression: string }) {
  const boxed = expression.startsWith("box:");
  const value = expression.replace(/^box:/, "");
  const segments = [""];
  for (const part of value.split(/(\[[^\[\]/]+\/[^\[\]/]+\])/g)) {
    if (boxed || /^\[[^\[\]/]+\/[^\[\]/]+\]$/.test(part)) {
      segments[segments.length - 1] += part;
    } else {
      const chunks = part.split(" + ");
      segments[segments.length - 1] += chunks[0];
      segments.push(...chunks.slice(1));
    }
  }
  return <>{segments.map((segment, segmentIndex) => {
    const text = segmentIndex ? `+ ${segment}` : segment;
    const parts = text.split(/(\[[^\[\]/]+\/[^\[\]/]+\]|√\d+)/).filter(Boolean).map((part, index) => {
      const fraction = part.match(/^\[([^/]+)\/([^\]]+)\]$/);
      if (fraction) return createElement("mfrac", { key: index }, createElement("mtext", null, fraction[1]), createElement("mtext", null, fraction[2]));
      if (part.startsWith("√")) return createElement("msqrt", { key: index }, createElement("mn", null, part.slice(1)));
      return createElement("mtext", { key: index }, part);
    });
    const row = createElement("mrow", null, parts);
    return <Fragment key={segmentIndex}>{segmentIndex > 0 && " "}{createElement("math", { className: `sample-formula${boxed ? " sample-formula-boxed" : ""}`, "aria-label": formulaLabel(text) }, row)}</Fragment>;
  })}</>;
}

function Workspace() {
  const { t } = useLanguage();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const question = questions[questionIndex];
  const correct = selected === question.answer;

  function continuePractice() {
    setQuestionIndex((current) => (current + 1) % questions.length);
    setSelected(null);
    setChecked(false);
  }

  return <section className="workspace" id="sample" aria-label={t("Interactive DIM mathematics practice sample")}>
    <aside className="workspace-sidebar" aria-label="Sample workspace navigation">
      <BrandLogo className="brand-logo-sidebar" lightOnDark />
      <div className="workspace-section-label"><Translate text={"Your preparation"} /></div>
      <nav>
        <a className="workspace-nav-active" href="#sample"><Translate text={"Practice"} /></a>
        <a href="#journey"><Translate text={"How it works"} /></a>
        <a href="#exams"><Translate text={"Exams"} /></a>
      </nav>
      <p><Translate text={"Take a question at a time. Keep the reasoning with you."} /></p>
    </aside>
    <div className="workspace-content">
      <div className="workspace-topbar">
        <div><span>DIM</span><b><Translate text={"Mathematics"} /></b></div>
        <span><Translate text={"Interactive sample"} /></span>
      </div>
      <div className="workspace-heading">
        <div>
          <p>{t(question.topic)}</p>
          <h2><Translate text={"One question, fully understood."} /></h2>
        </div>
        <div className="workspace-progress" aria-label={`${t("Question")} ${questionIndex + 1} ${t("of")} ${questions.length}`}>
          <span>{questionIndex + 1} <Translate text={"of"} />{" "}{questions.length}</span>
          <i><b style={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }} /></i>
        </div>
      </div>
      <div className="workspace-body">
        <div className="question-panel">
          <p className="ui-kicker"><Translate text={"Multiple choice"} /></p>
          <fieldset disabled={checked}>
            <legend>{t(question.prompt)} <span className="sample-question-expression"><Formula expression={question.expression} /></span></legend>
            <p className="question-instruction"><Translate text={"Choose the answer that best completes the question."} /></p>
            <div className={`answer-grid${question.options.length % 2 ? " has-odd-count" : ""}`}>
              {question.options.map((option, optionIndex) => <label className={`answer-choice ${selected === optionIndex ? "answer-choice-selected" : ""} ${checked && optionIndex === question.answer ? "answer-choice-correct" : ""} ${checked && selected === optionIndex && optionIndex !== question.answer ? "answer-choice-incorrect" : ""}`} key={option}>
                <input type="radio" name="sample-answer" checked={selected === optionIndex} onChange={() => setSelected(optionIndex)} aria-label={`${String.fromCharCode(65 + optionIndex)} ${formulaLabel(option)}${checked && optionIndex === question.answer ? `, ${t("correct answer")}` : checked && selected === optionIndex ? `, ${t("incorrect answer")}` : ""}`} />
                <span>{String.fromCharCode(65 + optionIndex)}</span>
                <Formula expression={option} />
              </label>)}
            </div>
          </fieldset>
          {checked ? <button className="sample-action" type="button" onClick={continuePractice}><Translate text={"Continue to another question"} /></button> : <button className="sample-action" type="button" disabled={selected === null} onClick={() => setChecked(true)}><Translate text={"Check answer"} /></button>}
        </div>
        <aside className="explanation-panel" aria-live="polite">
          <p className="ui-kicker">{t(checked ? "Your review" : "After you answer")}</p>
          {checked ? <>
            <h3>{t(correct ? "You found it." : "Here is the reasoning.")}</h3>
            <div className="equation"><Formula expression={question.expression} /></div>
            <ol>{question.steps.map((step) => <li key={step.title}>
              <strong>{t(step.title)}</strong>
              {step.text && <p className="sample-step-text">{t(step.text)}</p>}
              <div className="sample-step-expressions">{step.expressions.map((expression, index) => <div key={expression}>{step.notes?.[index] && <p className="sample-step-text">{t(step.notes[index])}</p>}<Formula expression={expression} /></div>)}</div>
              {step.after && <p className="sample-step-text">{t(step.after)}</p>}
            </li>)}</ol>
            <p className="explanation-copy"><strong>{t("Final answer:")} {String.fromCharCode(65 + question.answer)}</strong></p>
          </> : <>
            <h3><Translate text={"Make the connection."} /></h3>
            <p className="explanation-copy"><Translate text={"Check your answer to reveal the method in clear, manageable steps."} /></p>
          </>}
        </aside>
      </div>
    </div>
  </section>;
}

function JourneyHeading() {
  return <div className="section-heading journey-heading"><div><p className="section-label"><Translate text={"A clearer practice loop"} /></p><h2><Translate text={"Build understanding into every attempt."} /></h2></div><p><Translate text={"Effective preparation starts with learning. Understand the concepts, practise with real exam questions, check your answers against marking schemes, and turn your mistakes into progress."} /></p></div>;
}

function LearningJourney() {
  const { t } = useLanguage();
  const [active, setActive] = useState<JourneyStage>("learn");
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(0);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  useEffect(() => {
    const sticky = stickyRef.current;
    if (!sticky) return;
    const observer = new ResizeObserver(() => {
      sticky.style.setProperty("--journey-stage-height", `${sticky.offsetHeight}px`);
    });
    observer.observe(sticky);
    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!window.matchMedia("(max-width: 1200px), (pointer: coarse), (min-width: 1201px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)").matches) return;
    const nextIndex = Math.min(journey.length - 1, Math.max(0, Math.floor(progress * journey.length)));
    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActive(journey[nextIndex].id);
    }
  });

  function selectStage(index: number) {
    activeIndexRef.current = index;
    setActive(journey[index].id);
    if (trackRef.current && window.matchMedia("(max-width: 1200px), (pointer: coarse), (min-width: 1201px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)").matches) {
      const track = trackRef.current;
      const start = track.getBoundingClientRect().top + window.scrollY;
      const distance = Math.max(0, track.offsetHeight - window.innerHeight);
      window.scrollTo({ top: start + distance * (index + .5) / journey.length, behavior: "instant" });
    }
  }

  return <section className="journey-track" id="journey" ref={trackRef}>
    <noscript><style>{`.journey-track { height: auto !important; } .journey-sticky { position: static !important; min-height: 0 !important; } .journey-scroll-layout { display: none !important; } .journey-static-list { display: grid !important; position: static !important; width: auto !important; height: auto !important; overflow: visible !important; clip-path: none !important; white-space: normal !important; }`}</style></noscript>
    <div className="journey-mobile-intro shell"><JourneyHeading /></div>
    <div className="journey-section shell journey-sticky" ref={stickyRef}>
    <JourneyHeading />
    <div className="journey-layout journey-scroll-layout">
      <div className="journey-steps" role="group" aria-label={t("Learning stages")} style={{ "--journey-active": journey.findIndex((stage) => stage.id === active) } as React.CSSProperties}>
        {journey.map((stage, index) => <button type="button" key={stage.id} aria-pressed={active === stage.id} aria-controls="journey-preview" onClick={() => selectStage(index)} className={active === stage.id ? "journey-step journey-step-active" : "journey-step"}>
          <span className="journey-number">{stage.number}</span><span><b>{t(stage.title)}</b><small>{t(stage.description)}</small></span>
        </button>)}
      </div>
      <div className="journey-product journey-product-animated" id="journey-preview" aria-live="polite">
        <div className="journey-preview-sizers" aria-hidden="true">
          {journey.map((stage) => <JourneyVisual key={stage.id} active={stage.id} />)}
        </div>
        <AnimatePresence initial={false} mode="sync">
          <motion.div className="journey-preview-layer" key={active} initial={reducedMotion ? false : { opacity: 0, filter: "blur(5px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={reducedMotion ? { opacity: 0 } : { opacity: 0, filter: "blur(5px)" }} transition={{ duration: reducedMotion ? 0 : 0.4, ease: heroEase }}>
            <JourneyVisual active={active} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
    <div className="journey-static-list">
      {journey.map((stage) => <article className="journey-static-stage" key={stage.id}>
        <div className="journey-step journey-step-active"><span className="journey-number">{stage.number}</span><span><b>{t(stage.title)}</b><small>{t(stage.description)}</small></span></div>
        <div className="journey-product"><JourneyVisual active={stage.id} /></div>
      </article>)}
    </div>
    </div>
  </section>;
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

export default function Home() {
  const { language, t } = useLanguage();
  const dark = useIsDarkTheme();
  const headingWords = t("Exam practice. Made clear.").split(" ");
  const summaryWords = t(heroSummary).split(" ");
  return <div id="top" className="landing-page">
    <div className="landing-video-background" aria-hidden="true">
      {/* Browser extensions may add attributes to videos before hydration. */}
      <video key={dark ? "dark" : "light"} src={dark ? "/background.mp4" : "/background-light.mp4"} autoPlay muted loop playsInline preload="metadata" suppressHydrationWarning />
    </div>
    <a className="skip-link" href="#main"><Translate text={"Skip to content"} /></a>
    <SiteHeader />
    <main id="main">
      <section className="hero">
        <div className="shell hero-intro">
          <p className="hero-context">DIM, IGCSE, Digital SAT</p>
          <motion.h1 aria-label={t("Exam practice. Made clear.")} initial="hidden" animate="visible" variants={heroHeadingContainerVariants}>
            {headingWords.map((word, index) => <Fragment key={`${word}-${index}`}>{language === "en" && index === 2 && <br />}<motion.span className="hero-heading-word" aria-hidden="true" variants={heroHeadingWordVariants}>{word}{index < headingWords.length - 1 && !(language === "en" && index === 1) ? "\u00a0" : ""}</motion.span></Fragment>)}
          </motion.h1>
          <motion.p className="hero-summary" aria-label={t(heroSummary)} initial="hidden" animate="visible" variants={heroSummaryContainerVariants}>
            {summaryWords.map((word, index) => <motion.span className="hero-summary-word" aria-hidden="true" key={`${word}-${index}`} variants={heroSummaryWordVariants}>{word}{index < summaryWords.length - 1 ? "\u00a0" : ""}</motion.span>)}
          </motion.p>
          <motion.div className="hero-actions" initial="hidden" animate="visible" variants={heroActionsVariants}>
            <Link className="button button-primary" href="/revision-notes"><Translate text={"Revision Notes"} /></Link>
            <Link className="text-link" href="/past-papers"><Translate text={"Past Papers"} /></Link>
          </motion.div>
          <noscript><style>{`.hero-heading-word, .hero-summary-word, .principle-word, .hero-actions { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
        </div>
        <div className="shell hero-product"><Workspace /></div>
      </section>
      <section className="principles"><div className="shell principle-row">
        {principlePhrases.map((phrase, phraseIndex) => {
          const words = t(phrase).split(" ");
          return <motion.p aria-label={t(phrase)} custom={principlePhraseWordOffsets[phraseIndex]} initial="hidden" animate="visible" key={phrase} variants={principlePhraseVariants}>
            {words.map((word, wordIndex) => <motion.span className="principle-word" aria-hidden="true" key={`${word}-${wordIndex}`} variants={heroSummaryWordVariants}>{word}{wordIndex < words.length - 1 ? "\u00a0" : ""}</motion.span>)}
          </motion.p>;
        })}
      </div></section>
      <LearningJourney />
      <motion.section className="feature-section" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}>
        <noscript><style>{`.feature-reveal-word, .feature-product-reveal { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
        <div className="shell feature-layout">
          <div className="feature-copy">
            <motion.p className="section-label" aria-label={t(featureLabel)} variants={sectionHeadingContainerVariants}><RevealWords text={t(featureLabel)} variants={heroSummaryWordVariants} /></motion.p>
            <motion.h2 aria-label={t(featureHeading)} variants={sectionHeadingContainerVariants}><span className="feature-heading-line"><RevealWords text={t(featureHeadingFirst)} variants={heroSummaryWordVariants} /></span><span className="feature-heading-line"><RevealWords text={t(featureHeadingSecond)} variants={heroSummaryWordVariants} /></span></motion.h2>
            <motion.p aria-label={t(featureSummary)} variants={sectionSummaryContainerVariants}><RevealWords text={t(featureSummary)} variants={heroSummaryWordVariants} /></motion.p>
            <MotionLink className="text-link" href="/past-papers" aria-label={t(featureLink)} variants={featureLinkVariants}><RevealWords text={t(featureLink)} variants={heroSummaryWordVariants} /></MotionLink>
          </div>
          <motion.div className="feature-product feature-product-reveal" aria-label={t("Illustrative practice feedback example")} variants={featureProductVariants}>
            <div className="feature-product-top"><span><Translate text="Practice feedback" /></span><span>DIM · <Translate text="Mathematics" /></span></div>
            <div className="feature-product-body">
              <div className="feature-question">
                <p className="ui-kicker"><Translate text="Practice question" /></p>
                <div className="feature-question-math"><Formula expression={telescopingExpression} /></div>
                <dl className="feature-feedback-answers">
                  <div className="feature-answer-incorrect"><dt><Translate text="Your answer:" /></dt><dd><Formula expression="[3/34]" /></dd></div>
                  <div className="feature-answer-correct"><dt><Translate text="Correct answer:" /></dt><dd><Formula expression="[5/34]" /></dd></div>
                </dl>
                <p className="feature-example-note"><Translate text="Illustrative practice example" /></p>
              </div>
              <div className="reasoning-list">
                <div><span>01</span><p><strong><Translate text="Understand the method" /></strong><small><Translate text="Recognise the telescoping pattern." /></small><b><Formula expression="[1/n(n + 3)] = [1/3] × ([1/n] − [1/n + 3])" /></b></p></div>
                <div><span>02</span><p><strong><Translate text="Correct the mistake" /></strong><small><Translate text="Cancel the intermediate terms and simplify the remaining expression." /></small><b><Formula expression="[1/3] × ([1/2] − [1/17]) = [5/34]" /></b></p></div>
                <div><span>03</span><p><strong><Translate text="Reinforce your knowledge" /></strong><small><Translate text="Record the mistake and revisit the question in a future practice session." /></small></p></div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      <motion.section className="exam-section" id="exams" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ hidden: { opacity: 1 }, visible: { opacity: 1 } }}>
        <noscript><style>{`.feature-reveal-word, .exam-paths-reveal { opacity: 1 !important; filter: none !important; transform: none !important; }`}</style></noscript>
        <div className="shell exams-layout">
          <div className="exam-intro">
            <motion.p className="section-label" aria-label={t(examLabel)} variants={sectionHeadingContainerVariants}><RevealWords text={t(examLabel)} variants={heroSummaryWordVariants} /></motion.p>
            <motion.h2 aria-label={t(examHeading)} variants={sectionHeadingContainerVariants}><RevealWords text={t(examHeading)} variants={heroSummaryWordVariants} /></motion.h2>
            <motion.p aria-label={t(examSummary)} variants={sectionSummaryContainerVariants}><RevealWords text={t(examSummary)} variants={heroSummaryWordVariants} /></motion.p>
          </div>
          <motion.div className="exam-paths exam-paths-reveal" variants={examPathsVariants}>
            <article><span>DİM</span><h3><Translate text="Build your path to university in Azerbaijan." /></h3><p><Translate text="Strengthen your knowledge from Grade 8, prepare for graduation and university entrance examinations, and develop the skills needed for your next academic step." /></p><ExamActions /></article>
            <article><span>IGCSE</span><h3><Translate text="Build a strong academic foundation." /></h3><p><Translate text="Develop subject knowledge through structured revision and examination practice, preparing for further studies and international qualifications." /></p><ExamActions /></article>
            <article><span>Digital SAT</span><h3><Translate text="Prepare for international opportunities." /></h3><p><Translate text="Develop your Mathematics and Reading & Writing skills as part of your preparation for university admission opportunities in Azerbaijan and abroad." /></p><ExamActions /></article>
          </motion.div>
        </div>
      </motion.section>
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
