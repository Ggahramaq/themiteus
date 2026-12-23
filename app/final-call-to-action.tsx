"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Translate } from "./i18n/language";
import "./final-call-to-action.css";

export default function FinalCallToAction() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const entrance = (index: number) => ({
    initial: false as const,
    animate: visible && !reduced ? { opacity: [0, 1], y: [14, 0] } : { opacity: 1, y: 0 },
    transition: reduced ? { duration: 0 } : { duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  });

  return <section ref={ref} className="final-invitation" aria-labelledby="final-invitation-heading">
    <div className="shell final-invitation-content">
      <motion.h2 id="final-invitation-heading" {...entrance(0)}><Translate text="Start today. Build your tomorrow." /></motion.h2>
      <motion.p {...entrance(1)}><Translate text="Choose your subject and take the first step towards your next goal." /></motion.p>
      <motion.div className="final-invitation-action" {...entrance(2)}>
        <a href="#exams" className="hero-redesign-button hero-redesign-primary"><Translate text="Explore your exam" /><ArrowRight size={17} aria-hidden="true" /></a>
      </motion.div>
    </div>
  </section>;
}
