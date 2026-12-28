"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Translate } from "./i18n/language";
import "./educational-journey.css";

const stages = [
  { number: "01", title: "Prepare.", subtitle: "Build your foundation.", description: "Develop a genuine understanding of your subjects through accessible educational resources." },
  { number: "02", title: "Advance.", subtitle: "Turn knowledge into progress.", description: "Practise consistently, understand your mistakes and become a more confident learner." },
  { number: "03", title: "Achieve.", subtitle: "Open doors to your future.", description: "Work towards your academic ambitions and higher education opportunities." },
] as const;

export default function EducationalJourney() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const animate = inView && !reduced;
  return <section id="journey" ref={ref} className="education-journey" aria-labelledby="education-journey-heading">
    <div className="shell">
      <div className="education-journey-heading"><h2 id="education-journey-heading"><Translate text="We focus on impact of our work. Not profit made" /></h2><p><Translate text="Because academic goals matter. And so does a way to achieve them." /></p></div>
      <div className="education-journey-timeline">
        <motion.div aria-hidden="true" className="education-journey-line" initial={false} animate={animate ? { scaleX: [0, 1] } : { scaleX: 1 }} transition={reduced ? { duration: 0 } : { duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }} />
        <ol className="education-journey-stages">{stages.map((stage, index) => <motion.li key={stage.number} className="education-journey-stage" initial={false} animate={animate ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 }} transition={reduced ? { duration: 0 } : { duration: 0.55, delay: index * 0.55, ease: [0.22, 1, 0.36, 1] }}>
          {index < stages.length - 1 && <motion.span aria-hidden="true" className="education-journey-mobile-line" initial={false} animate={animate ? { scaleY: [0, 1] } : { scaleY: 1 }} transition={reduced ? { duration: 0 } : { duration: 0.55, delay: 0.2 + index * 0.55, ease: [0.22, 1, 0.36, 1] }} />}
          <span className="education-journey-node">{stage.number}</span>
          <div className="education-journey-copy"><h3><Translate text={stage.title} /></h3><p className="education-journey-subtitle"><Translate text={stage.subtitle} /></p><p className="education-journey-description"><Translate text={stage.description} /></p></div>
        </motion.li>)}</ol>
      </div>
      <!--className="education-journey-closing"><Translate text="From school examinations to higher education, every step matters." -->
      
    </div>
  </section>;
}
