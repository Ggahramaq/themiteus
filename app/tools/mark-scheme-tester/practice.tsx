"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { questions, subjects, type PracticeQuestion } from "./questions";
import { scopedStorage } from "../../lib/sync/scope";
import { Translate } from "../../i18n/language";
import type { Json } from "../../lib/sync/merge";
import { normalizePracticeHistory } from "../../lib/sync/practice-history";

type PrivateQuestion = PracticeQuestion & { privateImage?: string; privateMarkScheme?: string; examinationReference?: string; category?: string; marksVerified?: boolean };
type PrivateManifestEntry = { id: string; questionNumber: number; syllabusCode: string; subtopic: string; category: string; examinationReference: string; maximumMarks: number | null; imagePath: string; markSchemeImagePath: string };

type Item = { answer: string; working: string; revealed: boolean; score: number | null; skipped: boolean; attemptId: string };
type Session = { subject: string; chapter: string; ids: string[]; index: number; items: Record<string, Item>; results: boolean };
const sessionKey = "themiteus-topical-practice-session-v1";
const privateSessionKey = "themiteus-topical-private-0478-session-v1";
const historyKey = "themiteus-mark-scheme-history-v1";
const publicBank: PrivateQuestion[] = questions.filter(q => q.verified);
const freshItem = (): Item => ({ answer: "", working: "", revealed: false, score: null, skipped: false, attemptId: crypto.randomUUID() });
const safeLink = (url: string, page: number) => { try { const u = new URL(url); return u.protocol === "https:" ? `${u.origin}${u.pathname}${u.search}#page=${page}` : ""; } catch { return ""; } };
const isValid = (x: unknown, bank: PrivateQuestion[]): x is Session => {
  if (!x || typeof x !== "object") return false;
  const s = x as Session;
  return typeof s.subject === "string" && typeof s.chapter === "string" && Array.isArray(s.ids) && s.ids.length > 0 && s.ids.every(id => typeof id === "string" && bank.some(q => q.id === id)) && Number.isInteger(s.index) && s.index >= 0 && s.index < s.ids.length && !!s.items && typeof s.items === "object" && typeof s.results === "boolean";
};
const stateFor = (item: Item | undefined, marks: number) => item?.score != null ? item.score === marks ? "correct" : item.score === 0 ? "incorrect" : "partial" : "unanswered";

export default function Practice() {
  const [subject, setSubject] = useState("computer-science");
  const [chapter, setChapter] = useState("data-representation");
  const [session, setSession] = useState<Session | null>(null);
  const [browsing, setBrowsing] = useState(false);
  const [ready, setReady] = useState(false);
  const [history, setHistory] = useState<Json[]>([]);
  const [message, setMessage] = useState("");
  const [privateQuestions, setPrivateQuestions] = useState<PrivateQuestion[]>([]);
  const bank = useMemo(() => [...privateQuestions, ...publicBank], [privateQuestions]);
  const selectedSubject = subjects.find(s => s.id === subject) ?? subjects[0];
  const available = useMemo(() => bank.filter(q => q.subject === subject && q.chapterId === chapter), [subject, chapter, bank]);
  const current = session ? bank.find(q => q.id === session.ids[session.index]) : undefined;
  const item = current && session ? session.items[current.id] : undefined;
  const completed = session ? session.ids.filter(id => session.items[id]?.score != null || session.items[id]?.skipped).length : 0;
  const done = session ? session.ids.map(id => ({ q: bank.find(q => q.id === id)!, item: session.items[id] })).filter(x => x.q) : [];
  const earned = done.reduce((n, x) => n + (x.item?.score ?? 0), 0);
  const maximum = done.reduce((n, x) => n + x.q.marks, 0);
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const raw = scopedStorage.getItem(sessionKey);
      const saved = raw ? JSON.parse(raw) : null;
      if (isValid(saved, publicBank)) { setSession(saved); setSubject(saved.subject); setChapter(saved.chapter); }
      const savedHistory = JSON.parse(scopedStorage.getItem(historyKey) || "[]");
      if (Array.isArray(savedHistory)) setHistory(normalizePracticeHistory(savedHistory));
    } catch { setMessage("Saved practice could not be loaded on this device."); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || !session) return;
    try { scopedStorage.setItem(session.ids.some(id => id.startsWith("0478-data-representation-")) ? privateSessionKey : sessionKey, JSON.stringify(session)); }
    catch { setMessage("Changes could not be saved on this device. Check your browser storage settings."); }
  }, [session, ready]);
  useEffect(() => {
    const refresh = () => {
      try {
        const stored = JSON.parse(scopedStorage.getItem(historyKey) || "[]");
        if (Array.isArray(stored)) setHistory(normalizePracticeHistory(stored));
      } catch { setMessage("Practice history could not be refreshed."); }
    };
    window.addEventListener("themiteus-cloud-update", refresh);
    return () => window.removeEventListener("themiteus-cloud-update", refresh);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */
  const begin = (list: PracticeQuestion[]) => {
    if (!list.length) return;
    if (session && !session.results && !window.confirm("Start a new session? Your current session will be replaced.")) return;
    setSession({ subject, chapter, ids: list.map(q => q.id), index: 0, items: Object.fromEntries(list.map(q => [q.id, freshItem()])), results: false });
    setBrowsing(false);
  };
  const updateItem = (changes: Partial<Item>) => {
    if (!current) return;
    setSession(s => s ? { ...s, items: { ...s.items, [current.id]: { ...s.items[current.id], ...changes } } } : s);
  };
  const move = (index: number) => setSession(s => s ? { ...s, index: Math.max(0, Math.min(index, s.ids.length - 1)), results: false } : s);
  const confirmScore = (score: number) => {
    if (!current || !item || item.score !== null || !Number.isInteger(score) || score < 0 || score > current.marks) return;
    const result = { id: item.attemptId, attemptId: item.attemptId, questionId: current.id, answer: item.answer, missed: "", remember: "", understood: false, score: String(score), stage: "review", completedAt: new Date().toISOString(), maxMarks: current.marks, chapter: selectedSubject.topics.find(t => t.slug === current.chapterId)?.title ?? current.chapterId, subject: current.subject, syllabusCode: current.syllabusCode };
    try {
      const stored = JSON.parse(scopedStorage.getItem(historyKey) || "[]");
      if (!Array.isArray(stored)) throw new Error("Invalid history");
      const next = [result, ...normalizePracticeHistory(stored).filter(entry => typeof entry !== "object" || !entry || Array.isArray(entry) || entry.id !== result.id)];
      scopedStorage.setItem(historyKey, JSON.stringify(next)); setHistory(next); updateItem({ score, skipped: false });
    } catch { setMessage("Your mark could not be saved. Please try again."); }
  };
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;
    const controller = new AbortController();
    async function loadDevelopmentCollection() {
      try {
        const response = await fetch("/api/dev-topical/manifest.json", { cache: "no-store", signal: controller.signal });
        if (!response.ok) throw new Error("Collection unavailable");
        const entries: PrivateManifestEntry[] = await response.json();
        if (!Array.isArray(entries) || entries.length !== 78) throw new Error("Invalid collection");
        const local = entries.map((entry, index): PrivateQuestion => {
          const number = String(index + 1).padStart(2, "0");
          if (entry.questionNumber !== index + 1 || entry.id !== `0478-data-representation-${number}` || entry.syllabusCode !== "0478" || !["Definition Questions", "Theory Questions", "Practice Questions"].includes(entry.category) || typeof entry.subtopic !== "string" || typeof entry.examinationReference !== "string" || entry.imagePath !== `questions/${number}.png` || entry.markSchemeImagePath !== `mark-schemes/${number}.png` || !Number.isInteger(entry.maximumMarks) || (entry.maximumMarks as number) <= 0) throw new Error("Invalid question");
          return { id: entry.id, subject: "computer-science", syllabusCode: "0478", chapterId: "data-representation", year: 0, session: "", paper: "", question: String(entry.questionNumber), marks: entry.maximumMarks as number, questionPage: 0, markSchemePage: 0, questionPaperUrl: "", markSchemeUrl: "", verified: true, topic: entry.subtopic, category: entry.category, examinationReference: entry.examinationReference, privateImage: `/api/dev-topical/questions/${number}.png`, privateMarkScheme: `/api/dev-topical/mark-schemes/${number}.png`, marksVerified: true };
        });
        if (controller.signal.aborted) return;
        setPrivateQuestions(local);
        try {
          const saved = JSON.parse(scopedStorage.getItem(privateSessionKey) || "null");
          if (isValid(saved, [...local, ...publicBank])) setSession(current => current ?? saved);
        } catch { /* Preserve existing saved data if it cannot be read. */ }
      } catch {
        if (!controller.signal.aborted) setMessage("Questions are temporarily unavailable. Please try again later.");
      }
    }
    void loadDevelopmentCollection();
    return () => controller.abort();
  }, []);
  const exit = () => setBrowsing(true);
  return <main id="main" className="mst-page shell">
    <header className="mst-heading"><p className="mst-eyebrow">THEMITEUS PREP TOOLS</p><h1><Translate text="Questions by Topics" /></h1><p><Translate text="Practice exam questions organized by topic to strengthen your understanding." /></p></header>
    {message && <p role="status" className="mst-notice">{message}</p>}
    {(!session || browsing) ? <section className="mst-card"><h2>Choose your topic</h2><p>Choose a subject and chapter to start practising.</p><div className="mst-browser"><div className="mst-subject-list" role="group" aria-label="Subject">{subjects.map(s => <button key={s.id} className="mst-subject" aria-pressed={subject === s.id} onClick={() => { setSubject(s.id); setChapter(s.topics[0]?.slug ?? ""); }}>{s.title} <span>{s.code}</span></button>)}</div><div className="mst-topic-list" role="group" aria-label="Chapter">{selectedSubject.topics.map(t => { const topicQuestions = bank.filter(q => q.subject === subject && q.chapterId === t.slug); const completedIds = new Set(history.flatMap(entry => entry && typeof entry === "object" && !Array.isArray(entry) && typeof entry.questionId === "string" && topicQuestions.some(q => q.id === entry.questionId) ? [entry.questionId] : [])); const count = topicQuestions.length; return <button key={t.slug} className="mst-topic" aria-pressed={chapter === t.slug} onClick={() => setChapter(t.slug)}><strong>{t.title}</strong><span>{count} {count === 1 ? "question" : "questions"} · {completedIds.size} completed</span></button>; })}</div></div><div className="mst-actions"><button className="mst-primary" disabled={!available.length} onClick={() => begin(available)}>Start practice</button>{session && <button className="mst-secondary" onClick={() => setBrowsing(false)}>Return to session</button>}</div></section> : session.results ? <section className="mst-card"><h2>Session results</h2><p><strong>{maximum ? `${earned} / ${maximum} marks` : "Marks not yet verified"}</strong> {maximum ? `· ${Math.round(earned / maximum * 100)}%` : ""}</p><p>{done.filter(x => stateFor(x.item, x.q.marks) === "correct").length} correct · {done.filter(x => stateFor(x.item, x.q.marks) === "partial").length} partially correct · {done.filter(x => stateFor(x.item, x.q.marks) === "incorrect").length} incorrect · {done.filter(x => x.item?.score == null).length} skipped or unanswered</p><h3>By topic</h3>{[...new Set(done.map(x => x.q.topic || x.q.chapterId))].map(topic => { const group = done.filter(x => (x.q.topic || x.q.chapterId) === topic); const max = group.reduce((n, x) => n + x.q.marks, 0); return <p key={topic}>{topic}: {group.reduce((n, x) => n + (x.item?.score ?? 0), 0)} / {max}</p>; })}<div className="mst-actions"><button className="mst-primary" onClick={() => move(0)}>Review answers</button><button className="mst-secondary" disabled={!done.some(x => x.item?.score === 0)} onClick={() => begin(done.filter(x => x.item?.score === 0).map(x => x.q))}>Retry incorrect questions</button><button className="mst-secondary" onClick={exit}>Choose a topic</button></div></section> : current && item ? <>
      <button className="mst-text mst-back" onClick={exit}><ArrowLeft size={15} /> Choose a topic</button><section className="mst-card"><div className="mst-row"><h2>Question {session.index + 1} of {session.ids.length}</h2><span>{current.privateImage && !current.marksVerified ? "Marks not yet verified" : `${current.marks} ${current.marks === 1 ? "mark" : "marks"}`}</span></div><progress className="mst-progress" value={completed} max={session.ids.length} aria-label="Questions completed" /><p>{current.privateImage ? current.examinationReference : `Cambridge IGCSE ${current.syllabusCode}, ${current.session} ${current.year}, paper ${current.paper}, question ${current.question}`}</p>{current.topic && <p>{current.topic}</p>}{current.privateImage ? <><p>{current.category}</p>{/* Local development content is intentionally not optimized or published. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mst-private-question" src={current.privateImage} alt={`Original question ${current.question}, ${current.examinationReference}`} /></> : <a className="mst-link" href={safeLink(current.questionPaperUrl, current.questionPage)} target="_blank" rel="noopener noreferrer">Open original question <ExternalLink size={15} /></a>}</section>
      <section className="mst-card"><h2>Your answer</h2>{current.format === "multiple-choice" && !item.revealed && <fieldset className="mst-options"><legend>Choose an answer</legend>{["A", "B", "C", "D"].map(letter => <label key={letter} className={item.answer === letter ? "selected" : ""}><input type="radio" name="answer" checked={item.answer === letter} onChange={() => updateItem({ answer: letter })} />{letter}</label>)}</fieldset>}{current.format !== "multiple-choice" && <label className="mst-field">Answer<textarea value={item.answer} readOnly={item.revealed} rows={6} onChange={e => updateItem({ answer: e.target.value })} /></label>}<label className="mst-field">Working space<textarea value={item.working} readOnly={item.revealed} rows={3} onChange={e => updateItem({ working: e.target.value })} /></label>{current.privateImage && <p className="mst-small">Answers are saved on this device.</p>}{!item.revealed && <div className="mst-actions"><button className="mst-primary" disabled={!item.answer.trim()} onClick={() => updateItem({ revealed: true, skipped: false })}>Check answer</button></div>}</section>
      {item.revealed && <section className="mst-card"><h2>Mark scheme</h2><p>Your answer: <span className="mst-answer">{item.answer}</span></p>{current.privateMarkScheme ? <>
        {/* Local development content is intentionally not optimized or published. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="mst-private-question" src={current.privateMarkScheme} alt={`Original mark scheme for question ${current.question}, ${current.examinationReference}`} />
        </> : <><p>Compare your answer with the original marking guidance for question {current.question}.</p><a className="mst-link" href={safeLink(current.markSchemeUrl, current.markSchemePage)} target="_blank" rel="noopener noreferrer">Open original mark scheme <ExternalLink size={15} /></a>{current.answer && <p>Answer key: {current.answer}</p>}</>}{item.score === null ? <fieldset className="mst-options"><legend>How many marks did you earn?</legend>{Array.from({ length: current.marks + 1 }, (_, n) => <button type="button" className="mst-secondary" key={n} onClick={() => confirmScore(n)}>{n}/{current.marks}</button>)}</fieldset> : <p>Recorded: {item.score} / {current.marks} · {stateFor(item, current.marks)}</p>}</section>}
      <section className="mst-card"><h2>Question navigator</h2><div className="mst-navigator">{session.ids.map((id, i) => { const q = bank.find(entry => entry.id === id)!; return <button type="button" key={id} className={`mst-nav-item ${stateFor(session.items[id], q.marks)}`} aria-current={i === session.index ? "step" : undefined} aria-label={`Question ${i + 1}, ${stateFor(session.items[id], q.marks)}`} onClick={() => move(i)}>{i + 1}</button>; })}</div><div className="mst-actions"><button className="mst-secondary" disabled={session.index === 0} onClick={() => move(session.index - 1)}>Previous question</button><button className="mst-secondary" onClick={() => { if (item.score === null) updateItem({ skipped: true }); if (session.index + 1 < session.ids.length) move(session.index + 1); else setSession(s => s ? { ...s, results: true } : s); }}>Skip</button><button className="mst-primary" onClick={() => { if (session.index + 1 < session.ids.length) move(session.index + 1); else setSession(s => s ? { ...s, results: true } : s); }}>{session.index + 1 === session.ids.length ? "View results" : "Next question"}</button></div></section></> : <p>Unable to restore this question. <button onClick={exit}>Choose a topic</button></p>}
    <section className="mst-history"><h2>Practice history</h2>{history.length ? history.map((entry, index) => { if (!entry || typeof entry !== "object" || Array.isArray(entry)) return null; return <details className="mst-history-item" key={typeof entry.id === "string" ? entry.id : index}><summary>{String(entry.chapter || "Practice")} · Question {String(entry.questionId || "")} <strong>{String(entry.score ?? "")} / {String(entry.maxMarks ?? "")}</strong></summary><p className="mst-answer">{String(entry.answer || "No answer submitted.")}</p>{entry.completedAt && <p className="mst-small">{new Date(String(entry.completedAt)).toLocaleString()}</p>}</details>; }) : <p>Your completed attempts will appear here.</p>}</section>
  </main>;
}
