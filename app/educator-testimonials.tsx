"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { educatorTestimonials } from "./educator-testimonials-data";
import { Translate, useLanguage } from "./i18n/language";
import "./educator-testimonials.css";

const published = educatorTestimonials.filter((entry) =>
  entry.status === "published" && entry.name.trim() && entry.subject.en.trim() &&
  entry.role.en.trim() && entry.testimonial.en.trim()
);

function initials(name: string) {
  return name.trim().split(/\s+/u).slice(0, 2).map((part) => Array.from(part)[0]).join("").toLocaleUpperCase();
}

export default function EducatorTestimonials() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduced = useReducedMotion();
  const { language } = useLanguage();

  if (published.length === 0) return null;

  return <section ref={ref} className="educator-testimonials" aria-labelledby="educator-testimonials-heading">
    <div className="shell">
      <div className="educator-testimonials-heading">
        <h2 id="educator-testimonials-heading"><Translate text="Perspectives from educators." /></h2>
        <p><Translate text="Insights from educators who understand the challenges students face." /></p>
      </div>
      <div className="educator-testimonials-grid">
        {published.map((entry, index) => <motion.article key={`${entry.name}-${index}`} className="educator-testimonial-card"
          initial={false} animate={inView && !reduced ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}>
          <Quote className="educator-testimonial-quote-icon" size={22} aria-hidden="true" />
          <blockquote>{entry.testimonial[language] || entry.testimonial.en}</blockquote>
          <div className="educator-testimonial-person">
            {entry.photograph ? <Image src={entry.photograph} alt="" width={48} height={48} className="educator-testimonial-avatar" /> :
              <span className="educator-testimonial-avatar educator-testimonial-initials" aria-hidden="true">{initials(entry.name)}</span>}
            <div><p className="educator-testimonial-name">{entry.name}</p><p className="educator-testimonial-role">{entry.subject[language] || entry.subject.en} · {entry.role[language] || entry.role.en}{entry.institution && <> · {entry.institution}</>}</p></div>
          </div>
        </motion.article>)}
      </div>
    </div>
  </section>;
}
