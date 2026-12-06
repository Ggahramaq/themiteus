"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "../../i18n/language";
import { estimateSection, type Difficulty, type Section } from "./sat-scoring";
import { allocate, conversionRows, planSection, populationBands, populationMean } from "./sat-explore";
import { exploreCopy } from "./sat-explore-copy";
import SatDistribution from "./sat-distribution";

type Props = { values: [number, number, number, number]; reading: Difficulty; math: Difficulty };
const reportUrl = "https://reports.collegeboard.org/media/pdf/2026-total-group-sat-suite-of-assessments-annual-report-ada.pdf";
const clampScore = (value: number, min: number, max: number) => Math.max(min, Math.min(max, Number.isFinite(value) ? Math.round(value / 10) * 10 : min));

function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const reduced = useReducedMotion();
  return <div className="sat-disclosure">
    <button type="button" className="sat-disclosure-trigger" aria-expanded={open} aria-controls={id} onClick={() => setOpen(value => !value)}>
      <span>{title}</span><ChevronDown className="sat-disclosure-chevron" size={17} aria-hidden="true" />
    </button>
    <div id={id} className="sat-disclosure-region" inert={!open}>
      <AnimatePresence initial={false}>
        {open && <motion.div className="sat-disclosure-content" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: reduced ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>}
      </AnimatePresence>
    </div>
  </div>;
}

function ScoreInput({ label, value, min, max, disabled, onChange }: { label: string; value: number; min: number; max: number; disabled?: boolean; onChange: (value: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  return <label>{label}<input type="number" min={min} max={max} step="10" value={draft ?? value} disabled={disabled} onChange={e => { const text = e.target.value; setDraft(text); const n = Number(text); if (text && n >= min && n <= max && n % 10 === 0) onChange(n); }} onBlur={() => { if (draft && Number.isFinite(Number(draft))) onChange(clampScore(Number(draft), min, max)); setDraft(null); }} /></label>;
}

export default function SatExtras({ values, reading, math }: Props) {
  const { language } = useLanguage(); const t = exploreCopy[language];
  const rw = estimateSection("reading", values[0], values[1], reading); const ma = estimateSection("math", values[2], values[3], math);
  const total = rw.score + ma.score; const low = rw.low + ma.low; const high = rw.high + ma.high;
  const bandIndex = Math.min(5, Math.max(0, Math.floor((total - 400) / 200)));
  const lowerPercent = Math.max(0, populationBands.slice(0, bandIndex).reduce((a, b) => a + b, 0) - 3);
  const upperPercent = Math.min(100, populationBands.slice(0, bandIndex + 1).reduce((a, b) => a + b, 0) + 3);
  const [target, setTarget] = useState(1200); const [allocation, setAllocation] = useState<"balanced" | "math" | "custom">("balanced");
  const [customRead, setCustomRead] = useState(600); const [customMath, setCustomMath] = useState(600);
  const [section, setSection] = useState<Section>("reading"); const [difficulty, setDifficulty] = useState<Difficulty>("auto"); const [showAll, setShowAll] = useState(false); const [inspect, setInspect] = useState<number | null>(null);
  const max = section === "reading" ? 27 : 22; const currentCorrect = section === "reading" ? values[0] + values[1] : values[2] + values[3];
  const rows = useMemo(() => conversionRows(section, difficulty), [section, difficulty]); const examined = Math.min(inspect ?? currentCorrect, 2 * max); const row = rows[examined];
  const [readTarget, mathTarget] = allocation === "custom" ? [customRead, customMath] : allocate(target, allocation === "math" ? 50 : 0);
  const desired = readTarget + mathTarget;
  const readPaths = useMemo(() => planSection("reading", [values[0], values[1]], readTarget, reading), [values, readTarget, reading]);
  const mathPaths = useMemo(() => planSection("math", [values[2], values[3]], mathTarget, math), [values, mathTarget, math]);
  return <div className="sat-extra">
    <section className="sat-extra-section" aria-labelledby="sat-insights"><div className="sat-extra-heading"><h2 id="sat-insights">{t.insight}</h2><p>{t.insightDesc}</p></div>
      <div className="sat-card sat-insights-card"><p className="sat-data-label">{t.population}</p>
        <SatDistribution score={total} low={low} high={high} />
        <div className="sat-stats"><div><span>{t.current}</span><strong>{total}</strong><small>{t.range}: {low}–{high}</small></div><div><span>{t.percentile}</span><strong>{lowerPercent}–{upperPercent}%</strong></div><div><span>{t.avg}</span><strong>{populationMean}</strong><small>{t.difference}: {total - populationMean > 0 ? "+" : ""}{total - populationMean}</small></div></div><p className="sat-extra-note">{t.approx}</p><a href={reportUrl} target="_blank" rel="noreferrer">{t.source} ↗</a>
      </div>
    </section>
    <section className="sat-extra-section" aria-labelledby="sat-plan"><div className="sat-extra-heading"><h2 id="sat-plan">{t.planner}</h2><p>{t.plannerIntro}</p></div><div className="sat-card sat-plan">
      <div className="sat-plan-controls"><ScoreInput label={t.target} min={400} max={1600} value={desired} disabled={allocation === "custom"} onChange={setTarget} /><div className="sat-presets">{[1000,1200,1300,1400,1500,1550,1600].map(n => <button type="button" key={n} onClick={() => { setAllocation("balanced"); setTarget(n); }}>{n}</button>)}</div></div>
      <div className="sat-segment" role="group" aria-label={t.paths}>{(["balanced", "math", "custom"] as const).map(option => <button key={option} type="button" aria-pressed={allocation === option} onClick={() => { if (option === "custom") { const [a,b] = allocate(target); setCustomRead(a); setCustomMath(b); } setAllocation(option); }}>{option === "balanced" ? t.balanced : option === "math" ? t.mathFocus : t.custom}</button>)}</div>
      {allocation === "custom" && <div className="sat-custom-targets"><ScoreInput label={t.readTarget} min={200} max={800} value={customRead} onChange={setCustomRead} /><ScoreInput label={t.mathTarget} min={200} max={800} value={customMath} onChange={setCustomMath} /></div>}
      <div className="sat-plan-summary"><div><span>{t.current}</span><strong>{total}</strong></div><div><span>{t.target}</span><strong>{desired}</strong></div><div><span>{t.needed}</span><strong>+{Math.max(0, desired - total)}</strong></div></div>
      <div className="sat-plan-paths">{([[t.reading,readTarget,readPaths,reading],[t.math,mathTarget,mathPaths,math]] as const).map(([name,goal,paths,route]) => <div key={name}><h3>{name}: {goal}</h3><p>{t.route}: {t[route]}</p>{paths.length ? <><p>{t.extra}: <strong>+{paths[0].extra}</strong></p><ul>{paths.map(p => <li key={`${p.a}-${p.b}`}>{t.module} 1: {p.a} · {t.module} 2: {p.b} · {t.score}: {p.score} · {t.misses}: {p.misses}</li>)}</ul></> : <p>{t.noPath}</p>}</div>)}</div>
      <p className="sat-extra-note">{t.assumptions}</p><details><summary>{t.paths}</summary><ul>{([[t.balanced,0],[t.mathFocus,50],[t.readFocus,-50]] as const).map(([label, offset]) => { const [a,b] = allocate(desired,offset); return <li key={label}>{label}: {a} + {b} = {desired}</li>; })}</ul></details>
    </div></section>
    <section className="sat-extra-section" aria-labelledby="sat-explore"><div className="sat-extra-heading"><h2 id="sat-explore">{t.explorer}</h2><p>{t.explorerIntro}</p></div><div className="sat-card sat-conversion">
      <div className="sat-conversion-controls"><label>{t.section}<select value={section} onChange={e => { setSection(e.target.value as Section); setInspect(null); setShowAll(false); }}><option value="reading">{t.reading}</option><option value="math">{t.math}</option></select></label><label>{t.route}<select value={difficulty} onChange={e => setDifficulty(e.target.value as Difficulty)}><option value="auto">{t.auto}</option><option value="lower">{t.lower}</option><option value="higher">{t.higher}</option></select></label></div>
      <div className="sat-conversion-plot" role="img" aria-label={t.conversionChart}><svg viewBox="0 0 600 160" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="150" x2="600" y2="150" stroke="currentColor" opacity=".2"/>{rows.map(r => { const x = r.correct / (2 * max) * 600; return <line key={r.correct} x1={x} x2={x} y1={150 - (r.max - 200) / 600 * 140} y2={150 - (r.min - 200) / 600 * 140} stroke="currentColor" strokeWidth="4" opacity=".5" />; })}<circle cx={currentCorrect / (2 * max) * 600} cy={150 - ((section === "reading" ? rw.score : ma.score) - 200) / 600 * 140} r="6" fill="currentColor" /></svg></div>
      <div className="sat-axis"><span>{t.correct}: 0</span><span>{max * 2}</span></div><p className="sat-extra-note">{t.score}: 200–800</p><label className="sat-explore-range">{t.view}: {examined} / {max * 2}<input type="range" min="0" max={max * 2} value={examined} onChange={e => setInspect(Number(e.target.value))} /></label>
      <p className="sat-explore-detail">{t.correct}: {examined} · {t.score}: {row.min}–{row.max} · {t.band}: {row.low}–{row.high}</p><p className="sat-extra-note">{t.scored} {t.currentRow}: {currentCorrect}. {t.route}: {t[difficulty]}.</p>
      <div className="sat-table-wrap"><table><thead><tr><th>{t.correct}</th><th>{t.incorrect}</th><th>{t.score}</th><th>{t.band}</th></tr></thead><tbody>{rows.filter(r => showAll || Math.abs(r.correct - currentCorrect) <= 2 || r.correct === examined).map(r => <tr key={r.correct} className={r.correct === currentCorrect ? "sat-current-row" : undefined}><td>{r.correct}{r.correct === currentCorrect ? " •" : ""}</td><td>{2 * max - r.correct}</td><td>{r.min}–{r.max}</td><td>{r.low}–{r.high}</td></tr>)}</tbody></table></div><button type="button" className="sat-text-button" onClick={() => setShowAll(v => !v)}>{showAll ? t.collapse : t.full}</button>
    </div></section>
    <section className="sat-extra-section" aria-labelledby="sat-learning"><div className="sat-extra-heading"><h2 id="sat-learning">{t.learn}</h2></div><div className="sat-learning-grid">
      <article><h3>{t.structure}</h3><p>{t.structureText}</p><div className="sat-formula">{t.reading} + {t.math} = 400–1600</div></article><article><h3>{t.routing}</h3><p>{t.routingText}</p><Disclosure title={`${t.module} 1 → ${t.module} 2`}><p>{t.lower} / {t.higher}</p></Disclosure></article><article><h3>{t.pretest}</h3><p>{t.pretestText}</p><div className="sat-formula">50 + 4 / 54 · 40 + 4 / 44</div></article><article><h3>{t.uncertainty}</h3><p>{t.uncertaintyText}</p></article>
    </div></section>
    <section className="sat-extra-section" aria-labelledby="sat-faq"><div className="sat-extra-heading"><h2 id="sat-faq">{t.faq}</h2></div><div className="sat-faq">{t.questions.map((q,i) => <Disclosure key={q} title={q}><p>{t.answers[i]}</p></Disclosure>)}</div></section>
    <section className="sat-extra-section sat-method"><Disclosure title={t.methodology}><p>{t.methodologyText}</p><ul><li><a href="https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated" target="_blank" rel="noreferrer">{t.official} ↗</a></li><li><a href="https://satsuite.collegeboard.org/sat/whats-on-the-test/structure" target="_blank" rel="noreferrer">{t.structureSource} ↗</a></li><li><a href={reportUrl} target="_blank" rel="noreferrer">{t.report} ↗</a></li></ul></Disclosure><p>{t.disclaimer}</p></section>
  </div>;
}
