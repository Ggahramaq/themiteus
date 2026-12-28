"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Translate } from "./i18n/language";
import "./educational-journey.css";

const stages = [
  { number: "01", title: "Prepare.", subtitle: "Build your understanding.", description: "Choose your exam and subjects. Study our syllabus-aligned revision notes and make sure you understand the key concepts." },
  { number: "02", title: "Advance.", subtitle: "Test your knowledge.", description: "Practise topic-based questions and compare your answers to marking scheme, understand your mistakes and save difficult topics in the dashboard." },
  { number: "03", title: "Achieve.", subtitle: "Turn mistakes into high scores.", description: "Consistent practice of pastpapers and mistakes analysis will give returns. Grader predictor will help you identify your estimated grade before the official exam. " },
] as const;

export default function EducationalJourney() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const animate = inView && !reduced;
  return <section id="journey" ref={ref} className="education-journey" aria-labelledby="education-journey-heading">
    <div className="shell">
      <div className="education-journey-heading"><h2 id="education-journey-heading"><Translate text="We focus on impact of our work. Not profit made." /></h2><p><Translate text="Because academic goals matter. And so does a way to achieve them." /></p></div>
      <div className="education-journey-timeline">
        <motion.div aria-hidden="true" className="education-journey-line" initial={false} animate={animate ? { scaleX: [0, 1] } : { scaleX: 1 }} transition={reduced ? { duration: 0 } : { duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} />
        <ol className="education-journey-stages">{stages.map((stage, index) => <motion.li key={stage.number} className="education-journey-stage" initial={false} animate={animate ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 }} transition={reduced ? { duration: 0 } : { duration: 0.55, delay: index * 0.55, ease: [0.22, 1, 0.36, 1] }}>
          {index < stages.length - 1 && <motion.span aria-hidden="true" className="education-journey-mobile-line" initial={false} animate={animate ? { scaleY: [0, 1] } : { scaleY: 1 }} transition={reduced ? { duration: 0 } : { duration: 0.55, delay: 0.2 + index * 0.55, ease: [0.22, 1, 0.36, 1] }} />}
          <span className="education-journey-node">{stage.number}</span>
          <div className="education-journey-copy"><h3><Translate text={stage.title} /></h3><p className="education-journey-subtitle"><Translate text={stage.subtitle} /></p><p className="education-journey-description"><Translate text={stage.description} /></p></div>
        </motion.li>)}</ol>
      </div>
      
    </div>
  </section>;
}
