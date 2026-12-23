"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Translate } from "./i18n/language";
import "./mission-section.css";

const paragraphs = [
  "A student's future should be shaped by their ambition, not their financial circumstances.",
  "We started Themiteus because we believe every student in Azerbaijan deserves a fair opportunity to learn, prepare and pursue higher education.",
  "Our mission is to reduce educational inequality by making preparation resources and academic opportunities more accessible, regardless of a student's background.",
];

export default function MissionSection() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.12 });
  const reduced = useReducedMotion();
  const entrance = (index: number) => ({
    initial: false as const,
    animate: visible && !reduced ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] as const },
  });

  return <section id="mission" ref={ref} className="mission-editorial" aria-labelledby="mission-editorial-heading">
    <div className="shell">
      <div className="mission-editorial-content">
        <motion.p className="mission-editorial-label" {...entrance(0)}><Translate text="OUR MISSION" /></motion.p>
        <motion.h2 id="mission-editorial-heading" {...entrance(1)}><Translate text="Education should open doors, not depend on where you start." /></motion.h2>
        <div className="mission-editorial-copy">{paragraphs.map((paragraph, index) => <motion.p key={paragraph} {...entrance(index + 2)}><Translate text={paragraph} /></motion.p>)}</div>
        <motion.div className="mission-editorial-founders" {...entrance(5)}>
          <h3><Translate text="Two students. One shared mission." /></h3>
          <p><Translate text="Built by students who understand the challenges of being a student." /></p>
          <Link href="/about-us" className="mission-editorial-link"><Translate text="Discover our story" /><ArrowRight size={17} aria-hidden="true" /></Link>
        </motion.div>
      </div>
    </div>
  </section>;
}
