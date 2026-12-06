"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef, useState, type CSSProperties } from "react";
import { useLanguage } from "../../i18n/language";
import { populationBands, populationMean } from "./sat-explore";

const labels = {
  en: { chart: "SAT score distribution by score interval", score: "Your estimate", average: "Average", distribution: "Score distribution", range: "Illustrative scenario range", axis: "Share of test takers", scoreAxis: "SAT total score", band: "Score interval", share: "Share of test takers", inside: "Your estimate is in this interval.", outside: "Your estimate is not in this interval.", hint: "Select or focus a bar to see its details.", describe: "The bars show rounded percentages of SAT takers in the 2026 graduating class. The scenario range is not a confidence interval." },
  ru: { chart: "Распределение баллов SAT по интервалам", score: "Ваша оценка", average: "Среднее", distribution: "Распределение баллов", range: "Примерный диапазон сценариев", axis: "Доля участников", scoreAxis: "Общий балл SAT", band: "Интервал баллов", share: "Доля участников", inside: "Ваш предполагаемый балл находится в этом интервале.", outside: "Ваш предполагаемый балл находится за пределами этого интервала.", hint: "Выберите столбец или перейдите к нему, чтобы увидеть подробности.", describe: "Столбцы показывают округлённые проценты выпускников 2026 года, сдававших SAT. Диапазон сценариев не является доверительным интервалом." },
  az: { chart: "SAT ballarının aralıqlar üzrə bölgüsü", score: "Təxmini balınız", average: "Orta bal", distribution: "Balların bölgüsü", range: "Təxmini ssenari aralığı", axis: "İştirakçıların payı", scoreAxis: "Ümumi SAT balı", band: "Bal aralığı", share: "İştirakçıların payı", inside: "Təxmini balınız bu aralıqdadır.", outside: "Təxmini balınız bu aralıqda deyil.", hint: "Ətraflı məlumat üçün sütunu seçin və ya ona fokuslanın.", describe: "Sütunlar 2026-cı il məzunu SAT iştirakçılarının yuvarlaqlaşdırılmış faizlərini göstərir. Ssenari aralığı etibarlılıq intervalı deyil." },
} as const;

type Props = { score: number; low: number; high: number };
const percent = (n: number) => Math.max(0, Math.min(100, (n - 400) / 1200 * 100));
const interval = (index: number) => `${400 + index * 200}–${index === 5 ? 1600 : 590 + index * 200}`;

export default function SatDistribution({ score, low, high }: Props) {
  const { language } = useLanguage(); const t = labels[language];
  const chartRef = useRef<HTMLDivElement>(null);
  const visible = useInView(chartRef, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = Math.max(0, Math.min(5, Math.floor((score - 400) / 200)));
  const inspected = hovered ?? selected;
  const markerStyle = (value: number) => ({ "--marker-position": `${percent(value)}%` } as CSSProperties);

  return <div className="sat-distribution" ref={chartRef}>
    <div className="sat-chart-legend" aria-label={t.chart}>
      <span><i className="sat-key-score" />{t.score}</span><span><i className="sat-key-average" />{t.average}</span><span><i className="sat-key-bars" />{t.distribution}</span><span><i className="sat-key-range" />{t.range}</span>
    </div>
    <p className="sat-chart-axis-title">{t.axis}</p>
    <div className="sat-distribution-chart" role="group" aria-label={t.chart} aria-describedby="sat-distribution-description">
      <div className="sat-distribution-y" aria-hidden="true"><span>30%</span><span>20%</span><span>10%</span><span>0%</span></div>
      <div className="sat-distribution-plot">
        <div className="sat-distribution-grid" aria-hidden="true"><span /><span /><span /><span /></div>
        {high > low && <div className="sat-distribution-range" style={{ left: `${percent(low)}%`, width: `${percent(high) - percent(low)}%` }} aria-hidden="true" />}
        <div className="sat-distribution-bars">{populationBands.map((share, index) => <button key={index} type="button" className={`sat-distribution-bar${index === active ? " is-current" : ""}`} aria-pressed={selected === index} aria-label={`${t.band}: ${interval(index)}. ${t.share}: ${share}%. ${index === active ? t.inside : t.outside}`} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onClick={() => setSelected(value => value === index ? null : index)}>
          <motion.span className="sat-distribution-bar-fill" style={{ height: `${share / 30 * 100}%`, transformOrigin: "center bottom" }} initial={reduced ? false : { scaleY: 0 }} animate={{ scaleY: visible || reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : index * .04, ease: [0.22, 1, 0.36, 1] }} />
        </button>)}</div>
        <motion.div className="sat-distribution-marker sat-distribution-mean" style={markerStyle(populationMean)} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: visible || reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .3, delay: reduced ? 0 : .3 }} aria-hidden="true" />
        <motion.div className="sat-distribution-marker sat-distribution-current" style={markerStyle(score)} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: visible || reduced ? 1 : 0 }} transition={{ duration: reduced ? 0 : .3, delay: reduced ? 0 : .3 }} aria-hidden="true" />
        <span className="sat-distribution-marker-label sat-distribution-average-label" style={markerStyle(populationMean)} aria-hidden="true">{t.average}: {populationMean}</span>
        <span className="sat-distribution-marker-label sat-distribution-score-label" style={markerStyle(score)} aria-hidden="true">{t.score}: {score}</span>
        <div className="sat-distribution-x" aria-hidden="true">{[400, 600, 800, 1000, 1200, 1400, 1600].map(n => <span key={n}>{n}</span>)}</div>
      </div>
    </div>
    <p className="sat-distribution-x-title">{t.scoreAxis}</p>
    <div className="sat-distribution-tooltip" aria-live="polite">{inspected === null ? <span>{t.hint}</span> : <><strong>{t.band}: {interval(inspected)}</strong><span>{t.share}: {populationBands[inspected]}%</span><span>{inspected === active ? t.inside : t.outside}</span></>}</div>
    <p className="sat-sr-only" id="sat-distribution-description">{t.describe} {populationBands.map((share, index) => `${interval(index)}: ${share}%`).join("; ")}. {t.score}: {score}. {t.average}: {populationMean}. {t.range}: {low}–{high}.</p>
  </div>;
}
