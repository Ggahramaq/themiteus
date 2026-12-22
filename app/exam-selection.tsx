"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Globe, GraduationCap } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Translate } from "./i18n/language";
import "./exam-selection.css";

const examinations = [
  { title: "DİM Year 9", description: "Grade 9 graduation examinations.", icon: BookOpen, href: "/revision-notes#directory-revision-notes-dim" },
  { title: "DİM Year 11", description: "Grade 11 graduation examinations.", icon: GraduationCap, href: null },
  { title: "Cambridge IGCSE", description: "International secondary qualifications.", icon: Globe, href: "/revision-notes#directory-revision-notes-igcse" },
  { title: "Digital SAT", description: "University admissions examination.", icon: Calculator, href: null },
] as const;

export default function ExamSelection() {
  const ref = useRef<HTMLElement>(null);
  const visible = useInView(ref, { once: true, amount: 0.2 });
  return <section id="exams" ref={ref} className={`exam-selection${visible ? " is-visible" : ""}`} aria-labelledby="exam-selection-heading">
    <div className="shell">
      <h2 id="exam-selection-heading" className="exam-selection-heading exam-selection-reveal"><Translate text="What are you preparing for?" /></h2>
      <p className="exam-selection-description exam-selection-reveal"><Translate text="Choose your exam, subject and syllabus to get started." /></p>
      <ul className="exam-selection-grid">{examinations.map((exam, index) => {
        const Icon = exam.icon;
        const content = <><span className="exam-selection-icon"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></span><span className="exam-selection-title"><Translate text={exam.title} /></span><span className="exam-selection-card-description"><Translate text={exam.description} /></span><span className="exam-selection-action"><Translate text={exam.href ? "Explore resources" : "Notes and papers in preparation"} />{exam.href && <ArrowRight size={16} aria-hidden="true" />}</span></>;
        return <li className={`exam-selection-reveal exam-selection-item exam-selection-item-${index}`} key={exam.title}>{exam.href ? <Link className="exam-selection-card exam-selection-card-available" href={exam.href}>{content}</Link> : <div className="exam-selection-card exam-selection-card-unavailable">{content}</div>}</li>;
      })}</ul>
    </div>
  </section>;
}
