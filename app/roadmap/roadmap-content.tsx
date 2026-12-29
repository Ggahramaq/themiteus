"use client";

import Link from "next/link";
import { CircleCheck, CircleDashed, Hammer } from "lucide-react";
import { useLanguage } from "../i18n/language";
import { roadmap, type RoadmapStatus } from "./roadmap-data";

const copy = {
  en: { eyebrow: "Community", title: "Roadmap", intro: "What you can use today, what we are working on and what we hope to build next.", live: "Live", progress: "In progress", planned: "Planned", note: "Plans can change as we learn what students need most.", action: "Suggest an idea" },
  ru: { eyebrow: "Сообщество", title: "План развития", intro: "Чем можно пользоваться уже сейчас, над чем мы работаем и что хотим создать дальше.", live: "Доступно", progress: "В разработке", planned: "В планах", note: "Планы могут меняться: мы ориентируемся на то, что важнее всего ученикам.", action: "Предложить идею" },
  az: { eyebrow: "İcma", title: "İnkişaf planı", intro: "Bu gün nədən istifadə edə bilərsiniz, nə üzərində işləyirik və növbəti addımda nə yaratmaq istəyirik.", live: "İstifadədədir", progress: "Hazırlanır", planned: "Planlaşdırılır", note: "Şagirdlərə ən çox nəyin lazım olduğunu öyrəndikcə planlar dəyişə bilər.", action: "İdeya təklif edin" },
} as const;
const columns: { status: RoadmapStatus; Icon: typeof CircleCheck }[] = [
  { status: "live", Icon: CircleCheck }, { status: "progress", Icon: Hammer }, { status: "planned", Icon: CircleDashed },
];

export default function RoadmapContent() {
  const { language } = useLanguage();
  const t = copy[language];
  return <main id="main" className="community-page shell">
    <header className="community-hero"><p className="community-eyebrow">{t.eyebrow}</p><h1>{t.title}</h1><p>{t.intro}</p></header>
    <div className="community-section roadmap-grid">
      {columns.map(({ status, Icon }) => <section className={`community-card roadmap-column roadmap-${status}`} key={status} aria-labelledby={`roadmap-${status}`}>
        <h2 id={`roadmap-${status}`}><Icon size={20} aria-hidden="true" />{t[status]}</h2>
        <ul>{roadmap[status].map((item) => <li key={item.en.title}>
          <h3>{item.href ? <Link href={item.href}>{item[language].title}</Link> : item[language].title}</h3>
          <p>{item[language].body}</p>
        </li>)}</ul>
      </section>)}
    </div>
    <p className="roadmap-note"><span>{t.note}</span><Link className="community-link" href="/feedback?type=idea">{t.action} <span aria-hidden="true">→</span></Link></p>
  </main>;
}
