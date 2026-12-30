"use client";

import Link from "next/link";
import { useRef } from "react";
import { Lightbulb, MessageSquareText, Wrench } from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "./i18n/language";
import "./help-shape.css";

const copy = {
  en: {
    eyebrow: "BUILT WITH STUDENTS, FOR STUDENTS",
    heading: "Help shape",
    description: "We're building the platform we wish we had as students. Your ideas, experiences and suggestions help us decide what comes next.",
    action: "Share your feedback",
    blocks: [
      ["Have an idea?", "Tell us what would make studying easier."],
      ["Something not working?", "Let us know about an issue or a mistake."],
      ["Share your experience", "Tell others about your experience with Themiteus."],
    ],
  },
  ru: {
    eyebrow: "СОЗДАНО СО СТУДЕНТАМИ ДЛЯ СТУДЕНТОВ",
    heading: "Помогите улучшить",
    description: "Мы создаём платформу, которой нам самим не хватало во время учёбы. Ваши идеи, опыт и предложения помогают нам решать, что делать дальше.",
    action: "Поделитесь своим мнением",
    blocks: [
      ["Есть идея?", "Расскажите, что сделает подготовку удобнее."],
      ["Что-то не работает?", "Сообщите нам о проблеме или ошибке."],
      ["Поделитесь опытом", "Расскажите другим о своём опыте с Themiteus."],
    ],
  },
  az: {
    eyebrow: "ŞAGİRDLƏRLƏ BİRLİKDƏ, ŞAGİRDLƏR ÜÇÜN",
    heading: "Birlikdə inkişaf etdirək:",
    description: "Biz şagird olarkən ehtiyac duyduğumuz platformanı yaradırıq. Fikirləriniz, təcrübəniz və təklifləriniz növbəti addımlarımızı müəyyən etməyə kömək edir.",
    action: "Fikirlərinizi paylaşın",
    blocks: [
      ["Fikriniz var?", "Hazırlığı nəyin asanlaşdıracağını bizə yazın."],
      ["Nəsə işləmir?", "Problem və ya səhv barədə bizə bildirin."],
      ["Təcrübənizi paylaşın", "Themiteus təcrübənizi başqaları ilə bölüşün."],
    ],
  },
} as const;

const icons = [Lightbulb, Wrench, MessageSquareText] as const;
const destinations = ["/feedback", "/feedback", "/feedback?mode=review"] as const;

export default function HelpShape() {
  const { language } = useLanguage();
  const t = copy[language];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const reduced = useReducedMotion();
  const animation = inView && !reduced ? { opacity: [0, 1], y: [12, 0] } : { opacity: 1, y: 0 };

  return <section ref={ref} className="help-shape" aria-labelledby="help-shape-heading">
    <div className="shell help-shape-layout">
      <motion.div initial={false} animate={animation} transition={{ duration: reduced ? 0 : 0.5 }}>
        <p className="help-shape-eyebrow">{t.eyebrow}</p>
        <h2 id="help-shape-heading">{t.heading} <span>Themiteus.</span></h2>
        <p className="help-shape-description">{t.description}</p>
        <Link className="help-shape-action" href="/feedback">{t.action}</Link>
      </motion.div>
      <motion.div className="help-shape-links" initial={false} animate={animation} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.1 }}>
        {t.blocks.map(([title, description], index) => {
          const Icon = icons[index];
          return <Link className="help-shape-link" href={destinations[index]} key={destinations[index] + title}>
            <Icon size={20} aria-hidden="true" />
            <span><strong>{title}</strong><span>{description}</span></span>
          </Link>;
        })}
      </motion.div>
    </div>
  </section>;
}
