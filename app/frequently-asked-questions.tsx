"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { Translate } from "./i18n/language";
import "./frequently-asked-questions.css";

const questions = [
  { question: "Is Themiteus Prep free?", answer: "Our core revision notes are freely accessible. Optional resources may be introduced in the future to support the platform." },
  { question: "Who is Themiteus designed for?", answer: "Themiteus is for students preparing for school examinations, especially learners in Azerbaijan. Our resources can be used at your own pace." },
  { question: "Which examinations and subjects are supported?", answer: "Our resource directories cover DİM Year 9 and Cambridge IGCSE subjects. Availability varies by subject; a Digital SAT score calculator is also available, while SAT notes and papers are in preparation." },
  { question: "Are the resources aligned with my syllabus?", answer: "Our revision notes are organised around the relevant syllabuses. Check your examination board's latest syllabus for official requirements and updates." },
  { question: "Where do the educational resources come from?", answer: "We create our own revision materials and link to third-party examination resources where available. Third-party materials belong to their respective copyright holders; we do not claim ownership of them." },
  { question: "Is Themiteus affiliated with any examination boards?", answer: "No. Themiteus is an independent educational initiative and is not affiliated with, endorsed by or sponsored by DİM, Cambridge, the College Board or other examination authorities." },
  { question: "Will Themiteus help with university admissions?", answer: "University admissions guidance is part of our long-term ambition, but it is not currently available as a service." },
] as const;

export default function FrequentlyAskedQuestions() {
  const [open, setOpen] = useState<number | null>(null);
  const reduced = useReducedMotion();

  return <section className="homepage-faq" id="faq" aria-labelledby="homepage-faq-heading">
    <div className="shell homepage-faq-layout">
      <div className="homepage-faq-intro">
        <h2 id="homepage-faq-heading"><Translate text="Frequently asked questions." /></h2>
        <p><Translate text="Everything you need to know about Themiteus Prep." /></p>
      </div>
      <div className="homepage-faq-list">
        {questions.map((item, index) => {
          const expanded = open === index;
          const Icon = expanded ? Minus : Plus;
          return <div className="homepage-faq-item" key={item.question}>
            <h3><button type="button" aria-expanded={expanded} aria-controls={`homepage-faq-answer-${index}`} onClick={() => setOpen(expanded ? null : index)}>
              <span><Translate text={item.question} /></span><Icon size={20} strokeWidth={1.7} aria-hidden="true" />
            </button></h3>
            <motion.div id={`homepage-faq-answer-${index}`} className="homepage-faq-answer" aria-hidden={!expanded}
              initial={false} animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
              transition={reduced ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }}>
              <p><Translate text={item.answer} /></p>
            </motion.div>
          </div>;
        })}
      </div>
    </div>
  </section>;
}
