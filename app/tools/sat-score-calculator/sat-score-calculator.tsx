"use client";

import { Copy, ExternalLink, Info, Minus, Plus, RotateCcw } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { useLanguage } from "../../i18n/language";
import { copy } from "./sat-copy";
import { estimateSection, normalize, toCorrect, type Difficulty, type Estimate, type Section } from "./sat-scoring";
import SatExtras from "./sat-extras";
import { scopedStorage } from "../../lib/sync/scope";

type Labels = { [K in keyof typeof copy.en]: string };
type Mode = "correct" | "incorrect";
type State = { values: [number, number, number, number]; reading: Difficulty; math: Difficulty; mode: Mode };
const initial: State = { values: [0, 0, 0, 0], reading: "auto", math: "auto", mode: "correct" };
const storageKey = "themiteus-sat-calculator-v1";
const interfaceCopy = {
  en: { intro: "Estimate your SAT score, understand your performance, and explore different paths to your target score.", answers: "Your answers", understanding: "Understanding your estimate", variation: "Scoring variation", model: "About our scoring model", scale: "Estimated total score on the 400 to 1600 scale", info: "About the difficulty estimate" },
  ru: { intro: "Оцените свой результат SAT, изучите его и найдите пути к целевому баллу.", answers: "Ваши ответы", understanding: "Как понимать оценку", variation: "Различия в оценивании", model: "О нашей модели оценки", scale: "Предполагаемый общий балл по шкале от 400 до 1600", info: "Об оценке сложности" },
  az: { intro: "SAT balınızı təxmin edin, nəticənizi anlayın və hədəfinizə gedən yolları araşdırın.", answers: "Cavablarınız", understanding: "Təxmini nəticənizi anlayın", variation: "Qiymətləndirmə fərqləri", model: "Hesablama modelimiz haqqında", scale: "400–1600 şkalasında təxmini ümumi bal", info: "Çətinlik təxmini haqqında" },
} as const;
function loadState(): State {
  try {
    const raw = JSON.parse(scopedStorage.getItem(storageKey) || "null");
    if (!raw || !Array.isArray(raw.values) || raw.values.length !== 4 || !raw.values.every((v: unknown, i: number) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= (i < 2 ? 27 : 22))) return initial;
    if (!["auto", "lower", "higher"].includes(raw.reading) || !["auto", "lower", "higher"].includes(raw.math) || !["correct", "incorrect"].includes(raw.mode)) return initial;
    return raw as State;
  } catch { return initial; }
}

function ModuleControl({ label, section, max, correct, mode, onChange, t }: { label: string; section: string; max: number; correct: number; mode: Mode; onChange: (value: number) => void; t: Labels }) {
  const value = mode === "correct" ? correct : max - correct;
  const [draft, setDraft] = useState<string | null>(null);
  const name = `${section}, ${label}, ${mode === "correct" ? t.correct : t.incorrect}`;
  const invalid = draft !== null && (!/^\d+$/.test(draft) || Number(draft) > max);
  function update(n: number) { setDraft(null); onChange(toCorrect(n, max, mode)); }
  function commit() {
    if (draft !== null && /^\d+$/.test(draft)) update(normalize(Number(draft), max));
    setDraft(null);
  }
  return <div className="sat-module">
    <div className="sat-module-heading"><label htmlFor={`sat-range-${section}-${label}`}>{label}</label><span className="sat-stepper">
      <button type="button" aria-label={`${t.decrease} ${name}`} disabled={value === 0} onClick={() => update(value - 1)}><Minus size={16} aria-hidden="true" /></button>
      <input type="number" min={0} max={max} step={1} value={draft ?? value} aria-label={name} aria-invalid={invalid} aria-describedby={`hint-${section}-${label}`} onChange={e => { const next = e.target.value; setDraft(next); if (/^\d+$/.test(next) && Number(next) <= max) onChange(toCorrect(Number(next), max, mode)); }} onBlur={commit} onKeyDown={e => { if (e.key === "Enter") e.currentTarget.blur(); }} />
      <button type="button" aria-label={`${t.increase} ${name}`} disabled={value === max} onClick={() => update(value + 1)}><Plus size={16} aria-hidden="true" /></button>
    </span></div>
    <p className="sat-module-caption">{mode === "correct" ? t.correct : t.incorrect} / {max}</p>
    <span className={invalid ? "sat-validation" : "sat-sr-only"} id={`hint-${section}-${label}`}>{t.inputHint} {max}</span>
    <div className="sat-slider-row">
      <input id={`sat-range-${section}-${label}`} type="range" min={0} max={max} step={1} value={value} aria-label={name} style={{ "--sat-fill": `${value / max * 100}%` } as CSSProperties} onChange={e => { setDraft(null); update(Number(e.target.value)); }} />
    </div>
  </div>;
}

function SectionCard({ section, title, values, choice, mode, result, setValue, setChoice, t, info }: { section: Section; title: string; values: [number, number]; choice: Difficulty; mode: Mode; result: Estimate; setValue: (index: number, value: number) => void; setChoice: (choice: Difficulty) => void; t: Labels; info: string }) {
  const max = section === "reading" ? 27 : 22;
  const indicator = result.routing === "lower" ? t.likelyLower : result.routing === "higher" ? t.likelyHigher : t.uncertain;
  return <section className={`sat-card sat-section sat-${section}`} aria-labelledby={`${section}-heading`}>
    <div className="sat-section-head"><div><h2 id={`${section}-heading`}>{title}</h2><p>{values[0] + values[1]} {t.of} {max * 2} {t.correctShort} · {max * 2 - 4} {t.scored}</p></div></div>
    {[0, 1].map(index => <ModuleControl key={index} label={`${t.module} ${index + 1}`} section={section} max={max} correct={values[index]} mode={mode} onChange={v => setValue(index, v)} t={t} />)}
    <div className="sat-routing"><div className="sat-routing-heading"><label htmlFor={`sat-difficulty-${section}`}>{t.difficulty}</label><details className="sat-routing-info"><summary aria-label={info}><Info size={16} aria-hidden="true" /></summary><p>{t.routingNote}</p></details></div>
      <div className="sat-routing-controls"><p><strong>{choice === "auto" ? indicator : choice === "lower" ? t.lower : t.higher}</strong></p><select id={`sat-difficulty-${section}`} value={choice} onChange={e => setChoice(e.target.value as Difficulty)}><option value="auto">{t.auto}</option><option value="lower">{t.lower}</option><option value="higher">{t.higher}</option></select></div></div>
  </section>;
}

export default function SatScoreCalculator() {
  const { language } = useLanguage(); const t: Labels = copy[language];
  const ui = interfaceCopy[language];
  const [state, setState] = useState<State>(initial); const [ready, setReady] = useState(false); const [message, setMessage] = useState("");
  useEffect(() => { const id = requestAnimationFrame(() => { setState(loadState()); setReady(true); }); return () => cancelAnimationFrame(id); }, []);
  useEffect(() => { if (ready) { try { scopedStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* Storage is optional. */ } } }, [state, ready]);
  const reading = estimateSection("reading", state.values[0], state.values[1], state.reading);
  const math = estimateSection("math", state.values[2], state.values[3], state.math);
  function updateValue(index: number, value: number) { setState(s => { const values: State["values"] = [...s.values]; values[index] = value; return { ...s, values }; }); }
  async function copyResults() {
    const text = `Themiteus Prep - ${t.title}\n\n${t.reading}:\n${t.module} 1: ${state.values[0]}/27\n${t.module} 2: ${state.values[1]}/27\n${t.estimated}: ${reading.score} (${reading.low}–${reading.high})\n\n${t.math}:\n${t.module} 1: ${state.values[2]}/22\n${t.module} 2: ${state.values[3]}/22\n${t.estimated}: ${math.score} (${math.low}–${math.high})\n\n${t.total}: ${reading.score + math.score}/1600\n${t.range}: ${reading.low + math.low}–${reading.high + math.high}\n\n${t.unofficial}`;
    try { await navigator.clipboard.writeText(text); setMessage(t.copied); } catch { setMessage(t.copyFailed); }
  }
  return <main id="main" className="sat-page shell">
    <header className="sat-heading"><h1>{t.title}</h1><p>{ui.intro}</p><p className="sat-provisional">{t.provisional}</p></header>
    <section className="sat-card sat-overview" aria-label={t.total}>
      <div className="sat-overview-main"><p className="sat-kicker">{t.total}</p><div className="sat-total"><strong key={reading.score + math.score} className="sat-score-change">{reading.score + math.score}</strong><span>/ 1600</span></div><p className="sat-muted">{t.range}: {reading.low + math.low}–{reading.high + math.high}</p>
        <div className="sat-total-scale" role="meter" aria-label={ui.scale} aria-valuemin={400} aria-valuemax={1600} aria-valuenow={reading.score + math.score}><div className="sat-total-track"><span className="sat-total-marker" style={{ left: `${(reading.score + math.score - 400) / 1200 * 100}%` }} /></div><div className="sat-scale-labels" aria-hidden="true"><span>400</span><span>1000</span><span>1600</span></div></div>
      </div>
      <div className="sat-overview-sections">{([[t.reading, reading], [t.math, math]] as const).map(([name, result]) => <div className="sat-breakdown" key={name}><div><span>{name}</span><strong key={result.score} className="sat-score-change">{result.score}</strong></div><p>{t.range}: {result.low}–{result.high}</p><div className="sat-progress" role="progressbar" aria-label={name} aria-valuemin={200} aria-valuemax={800} aria-valuenow={result.score}><span style={{ width: `${(result.score - 200) / 600 * 100}%` }} /></div></div>)}</div>
    </section>
    <div className="sat-workspace">
      <div className="sat-toolbar-main"><h2>{ui.answers}</h2><div className="sat-mode" role="group" aria-label={`${t.correct} / ${t.incorrect}`}><button type="button" aria-pressed={state.mode === "correct"} onClick={() => setState(s => ({ ...s, mode: "correct" }))}>{t.correct}</button><button type="button" aria-pressed={state.mode === "incorrect"} onClick={() => setState(s => ({ ...s, mode: "incorrect" }))}>{t.incorrect}</button></div></div>
      <div className="sat-actions"><button type="button" onClick={() => { setState(initial); setMessage(""); }}><RotateCcw size={16} aria-hidden="true" />{t.reset}</button><button type="button" onClick={copyResults}><Copy size={16} aria-hidden="true" />{t.copy}</button><span role="status">{message}</span></div>
      <SectionCard section="reading" title={t.reading} values={[state.values[0], state.values[1]]} choice={state.reading} mode={state.mode} result={reading} setValue={(i, v) => updateValue(i, v)} setChoice={v => setState(s => ({ ...s, reading: v }))} t={t} info={ui.info} />
      <SectionCard section="math" title={t.math} values={[state.values[2], state.values[3]]} choice={state.math} mode={state.mode} result={math} setValue={(i, v) => updateValue(i + 2, v)} setChoice={v => setState(s => ({ ...s, math: v }))} t={t} info={ui.info} />
    </div>
    <section className="sat-understanding" aria-labelledby="sat-understanding-heading"><h2 id="sat-understanding-heading">{ui.understanding}</h2><div className="sat-understanding-grid"><div><h3>{t.adaptive}</h3><p>{t.adaptiveText}</p></div><div><h3>{t.unscored}</h3><p>{t.unscoredText}</p></div><div><h3>{ui.variation}</h3><p>{t.formsText}</p></div></div><p className="sat-shared-routing">{t.routingNote}</p><details><summary>{ui.model}</summary><p>{t.sourceText}</p><p>{t.likelyLower}: &lt;50% · {t.uncertain}: 50–80% · {t.likelyHigher}: &gt;80%</p><a href="https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated" target="_blank" rel="noopener noreferrer">{t.learn} <ExternalLink size={14} aria-hidden="true" /></a></details></section>
    <SatExtras values={state.values} reading={state.reading} math={state.math} />
  </main>;
}
