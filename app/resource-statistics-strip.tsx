"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useLanguage } from "./i18n/language";
import type { ResourceStatistics } from "./resource-statistics";
import "./resource-statistics.css";

export default function ResourceStatisticsStrip({ statistics }: { statistics: ResourceStatistics }) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const numbersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const progressRef = useRef(1);
  const formatterRef = useRef(new Intl.NumberFormat("en-US"));
  const completedRef = useRef(false);
  const inView = useInView(sectionRef, { once: true, amount: 0.45 });
  const reducedMotion = useReducedMotion();
  const { revisionTopics, subjects } = statistics;
  const pastPapers = 4059;
  const hoursOnNotes = 1000;
  const entries = [
    { value: pastPapers, label: "Past Papers", suffix: "" },
    { value: hoursOnNotes, label: "Hours spent on notes", suffix: "+" },
    { value: revisionTopics, label: "Revision topics" },
    { value: subjects, label: "Subjects" },
  ];
  const locale = language === "az" ? "az-AZ" : language === "ru" ? "ru-RU" : "en-US";
  const finalFormatter = new Intl.NumberFormat(locale);

  useEffect(() => {
    formatterRef.current = new Intl.NumberFormat(locale);
    [pastPapers, hoursOnNotes, revisionTopics, subjects].forEach((value, index) => {
      const element = numbersRef.current[index];
      if (element) element.textContent = formatterRef.current.format(Math.round(value * progressRef.current));
    });
  }, [locale, revisionTopics, subjects]);

  useEffect(() => {
    if (!inView || reducedMotion === null || completedRef.current) return;
    const values = [pastPapers, hoursOnNotes, revisionTopics, subjects];
    if (reducedMotion) {
      progressRef.current = 1;
      completedRef.current = true;
      values.forEach((value, index) => {
        const element = numbersRef.current[index];
        if (element) element.textContent = formatterRef.current.format(value);
      });
      return;
    }
    const controls = animate(0, 1, {
      duration: 3.5,
      ease: [0.165, 0.84, 0.44, 1],
      onUpdate: progress => {
        progressRef.current = progress;
        values.forEach((value, index) => {
          const element = numbersRef.current[index];
          if (element) element.textContent = formatterRef.current.format(Math.round(value * progress));
        });
      },
      onComplete: () => { progressRef.current = 1; completedRef.current = true; },
    });
    return () => controls.stop();
  }, [inView, reducedMotion, revisionTopics, subjects]);

  return <section ref={sectionRef} className="resource-statistics" aria-label={t("Available educational resources")}>
    <dl className="shell resource-statistics-grid">{entries.map((entry, index) => <div className="resource-statistics-item" key={entry.label}>
      <dt>{t(entry.label)}</dt>
      <dd><span className="sr-only">{finalFormatter.format(entry.value)}{entry.suffix}</span><span aria-hidden="true"><span ref={element => { numbersRef.current[index] = element; }}>{finalFormatter.format(entry.value)}</span>{entry.suffix}</span></dd>
    </div>)}</dl>
  </section>;
}
