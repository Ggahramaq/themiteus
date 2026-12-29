"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { questions, subjects, type PracticeQuestion } from "./questions";
import MultipleChoice from "./multiple-choice";
import { localWorkspaceRepository } from "../../dashboard/workspace-data";
import { scopedStorage, scopedKey, scopeIdentity } from "../../lib/sync/scope";
import { normalizePracticeHistory } from "../../lib/sync/practice-history";
import { Translate, useLanguage } from "../../i18n/language";
import type { Json } from "../../lib/sync/merge";

type Attempt = { attemptId?: string; questionId: string; answer: string; missed: string; remember: string; understood: boolean; score: string; stage: "answer" | "review" };
type Result = Attempt & { id?: string; completedAt: string; maxMarks: number; chapter: string; subject?: string; syllabusCode?: string; correctAnswer?: string };
type Session = { subjectId?: string; chapterId: string; attempted: string[]; correct: number; incorrect: number };
// Keep previous subject drafts intact while this tool is limited to this chapter.
const draftKey = "themiteus-data-representation-draft-v1";
const historyKey = "themiteus-mark-scheme-history-v1";
const sessionKey = "themiteus-data-representation-session-v1";
const browseKey = "themiteus-data-representation-browsing-v1";
function loadHistory(): Result[] {
  const raw = scopedStorage.getItem(historyKey);
  const parsed = JSON.parse(raw || "[]");
  if (!Array.isArray(parsed)) throw new Error("Invalid practice history");
  const normalized = normalizePracticeHistory(parsed as Json[]);
  if (JSON.stringify(parsed) !== JSON.stringify(normalized)) scopedStorage.setItem(historyKey, JSON.stringify(normalized));
  return normalized as Result[];
}
const fresh = (questionId: string): Attempt => ({ attemptId: crypto.randomUUID(), questionId, answer: "", missed: "", remember: "", understood: false, score: "", stage: "answer" });
const link = (url: string, page: number) => { try { const parsed = new URL(url); return parsed.protocol === "https:" ? (parsed.hash ? url : `${url}#page=${page}`) : ""; } catch { return ""; } };

export default function Tester() {
  const { t } = useLanguage();
  const pageTitle = `${t("Questions by Topics")} | Themiteus Prep`;
  const pageDescription = t("Practice exam questions organized by topic to strengthen your understanding.");
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = meta?.content;
    document.title = pageTitle;
    if (meta) meta.content = pageDescription;
    return () => {
      if (document.title === pageTitle) document.title = previousTitle;
      if (meta && previousDescription !== undefined && meta.content === pageDescription) meta.content = previousDescription;
    };
  }, [pageTitle, pageDescription]);
  const [subjectId, setSubjectId] = useState("computer-science");
  const [chapterId, setChapterId] = useState("data-representation");
  const [attempt, setAttempt] = useState<Attempt | null>(null);
  const [history, setHistory] = useState<Result[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [browsing, setBrowsing] = useState(false);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  const reduced = useReducedMotion();
  const subject = subjects.find(s => s.id === subjectId) ?? subjects[0];
  const chapter = subject.topics.find(t => t.slug === chapterId);
  const chapterHistory = history.filter(result => questions.some(q => q.id === result.questionId && q.subject === subject.id && q.chapterId === chapterId));
  const visibleHistory = history.filter(result => questions.some(q => q.id === result.questionId && q.subject === "computer-science" && q.chapterId === "data-representation"));
  const eligible = (q: PracticeQuestion) => q.subject === "computer-science" && q.chapterId === "data-representation" && q.verified && !!link(q.questionPaperUrl, q.questionPage) && !!link(q.markSchemeUrl, q.markSchemePage);
  const available = questions.filter(q => eligible(q) && q.subject === subject.id && q.chapterId === chapterId);
  const question = questions.find(q => q.id === attempt?.questionId && eligible(q));
  const questionSubject = subjects.find(s => s.id === question?.subject);
  const questionChapter = questionSubject?.topics.find(t => t.slug === question?.chapterId);
  const canResumeSelectedBank = !!attempt && question?.subject === subject.id && question.chapterId === chapterId && question.format === available[0]?.format;

  // Restore browser-only storage after hydration; it is not available during server rendering.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const saved = JSON.parse(scopedStorage.getItem(draftKey) || "null") as Attempt | null;
      const savedHistory = loadHistory();
      const savedSession = JSON.parse(scopedStorage.getItem(sessionKey) || "null") as Session | null;
      if (saved && questions.some(q => q.id === saved.questionId && eligible(q))) { setAttempt(saved); const q = questions.find(q => q.id === saved.questionId)!; setSubjectId(q.subject); setChapterId(q.chapterId); }
      if (Array.isArray(savedHistory)) setHistory(savedHistory);
      if (savedSession && Array.isArray(savedSession.attempted)) setSession(savedSession);
      if (saved && scopedStorage.getItem(browseKey) === "true") setBrowsing(true);
    } catch { setNotice("Local storage is unavailable. Your work may not be saved on this device."); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try { if (attempt) scopedStorage.setItem(draftKey, JSON.stringify(attempt)); else scopedStorage.removeItem(draftKey); }
    catch { setNotice("Local storage is unavailable. Your work may not be saved on this device."); }
  }, [attempt, ready]);
  useEffect(() => { if (!ready) return; try { if (session) scopedStorage.setItem(sessionKey, JSON.stringify(session)); else scopedStorage.removeItem(sessionKey); } catch { setNotice("Local storage is unavailable. Your work may not be saved on this device."); } }, [session, ready]);
  useEffect(() => { if (!ready) return; try { if (attempt && browsing) scopedStorage.setItem(browseKey, "true"); else scopedStorage.removeItem(browseKey); } catch { setNotice("Local storage is unavailable. Your work may not be saved on this device."); } }, [attempt, browsing, ready]);
  useEffect(() => { const refresh=()=>{try{setHistory(loadHistory());}catch{setNotice("Could not refresh practice history.");}};window.addEventListener("themiteus-cloud-update",refresh);return()=>window.removeEventListener("themiteus-cloud-update",refresh);},[]);
  /* eslint-enable react-hooks/set-state-in-effect */
  const update = (changes: Partial<Attempt>) => setAttempt(current => current ? { ...current, ...changes } : null);
  const start = (list: PracticeQuestion[], exclude?: string) => {
    if (attempt && !window.confirm("Start a new question? Save your result first if you want to keep it in practice history.")) return;
    const others = list.filter(q => q.id !== exclude);
    const choices = others.length ? others : list;
    if (choices.length) { setAttempt(fresh(choices[Math.floor(Math.random() * choices.length)].id)); setBrowsing(false); setNotice(others.length || !exclude ? "" : "This is currently the only verified question in this chapter."); }
  };
  const startMultipleChoice = (list: PracticeQuestion[], continuing = false) => {
    if (!list.length) return;
    const active = continuing && session?.chapterId === list[0].chapterId && (!session.subjectId || session.subjectId === list[0].subject) ? session : { subjectId: list[0].subject, chapterId: list[0].chapterId, attempted: [], correct: 0, incorrect: 0 };
    const remaining = list.filter(q => !active.attempted.includes(q.id));
    if (!remaining.length) { setNotice("You have completed every question in this chapter. Choose another chapter or finish practice."); return; }
    setSession(active); setAttempt(fresh(remaining[Math.floor(Math.random() * remaining.length)].id)); setBrowsing(false); setNotice("");
  };
  const submitChoice = () => {
    if (!attempt || !question || !questionChapter || !question.answer || !/^[ABCD]$/.test(attempt.answer)) return;
    const correct = attempt.answer === question.answer;
    const completed: Attempt = { ...attempt, stage: "review", score: correct ? String(question.marks) : "0" };
    const result: Result = { ...completed, id: attempt.attemptId ?? crypto.randomUUID(), completedAt: new Date().toISOString(), maxMarks: question.marks, chapter: questionChapter.title, subject: question.subject, syllabusCode: question.syllabusCode, correctAnswer: question.answer };
    let currentHistory=history;try{currentHistory=loadHistory();}catch{/* Keep the visible history if storage is unavailable. */}const next = [result, ...currentHistory.filter(item=>item.id!==result.id)];
    try { scopedStorage.setItem(historyKey, JSON.stringify(next)); setHistory(next); } catch { setNotice("Could not save this attempt. Check your browser's storage settings."); }
    if (!correct) {
      try {
        const workspace = localWorkspaceRepository.load();
        const mistake = { id: `practice:${question.id}`, resourceId: `igcse:${question.subject}:past-papers`, questionReference: `${question.syllabusCode} · ${question.session} ${question.year} · ${question.paper} · Q${question.question}`, questionUrl: link(question.questionPaperUrl, question.questionPage), answer: attempt.answer, correction: question.answer };
        localWorkspaceRepository.save({ ...workspace, mistakes: [...workspace.mistakes.filter((item) => item.id !== mistake.id), mistake] });
        window.dispatchEvent(new StorageEvent("storage", { key: scopedKey("themiteus-learning-workspace-v1") }));
      } catch { setNotice("The answer was recorded, but the mistake book could not be updated on this device."); }
    }
    setSession(current => { const currentSession = current?.chapterId === question.chapterId && (!current.subjectId || current.subjectId === question.subject) ? current : { subjectId: question.subject, chapterId: question.chapterId, attempted: [], correct: 0, incorrect: 0 }; return { ...currentSession, subjectId: question.subject, attempted: [...currentSession.attempted, question.id], correct: currentSession.correct + (correct ? 1 : 0), incorrect: currentSession.incorrect + (correct ? 0 : 1) }; });
    setAttempt(completed);
  };
  const finish = () => {
    if (!attempt || !question || !questionChapter || attempt.score === "") return;
    const score = Number(attempt.score);
    if (!Number.isInteger(score) || score < 0 || score > question.marks) { setNotice(`Enter a whole number between 0 and ${question.marks}.`); return; }
    const result: Result = { ...attempt, id: attempt.attemptId ?? crypto.randomUUID(), score: String(score), completedAt: new Date().toISOString(), maxMarks: question.marks, chapter: questionChapter.title, subject: question.subject, syllabusCode: question.syllabusCode };
    let currentHistory=history;try{currentHistory=loadHistory();}catch{/* Keep the visible history if storage is unavailable. */}const next = [result, ...currentHistory.filter(item=>item.id!==result.id)];
    try { scopedStorage.setItem(historyKey, JSON.stringify(next)); setHistory(next); setNotice("Attempt saved on this device."); }
    catch { setNotice("Could not save this attempt. Check your browser's storage settings."); }
  };
  return <main id="main" className="mst-page shell">
    <header className="mst-heading"><p className="mst-eyebrow">THEMITEUS PREP TOOLS</p><h1><Translate text="Questions by Topics" /></h1><p><Translate text="Practice exam questions organized by topic to strengthen your understanding." /></p></header>
    {notice && <p className="mst-notice" role="status">{notice}</p>}
    <motion.div key={attempt && !browsing ? `${attempt.questionId}-${attempt.stage}` : "choose"} initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}>
      {(!attempt || browsing) && <section className="mst-card" aria-labelledby="mst-choose"><p className="mst-eyebrow">START PRACTISING</p><h2 id="mst-choose">Choose your topic</h2><p>Explore the available Computer Science topic.</p>
        <div className="mst-browser">
          <div className="mst-subject-list" role="group" aria-label="Subject">
            {subjects.map(item => <button key={item.id} type="button" className="mst-subject" aria-pressed={subjectId === item.id} onClick={() => { setSubjectId(item.id); setChapterId("data-representation"); }}>IGCSE {item.title} <span>{item.code}</span></button>)}
          </div>
          <div className="mst-topic-list" role="group" aria-label={`${subject.title} topics`}>
            {subject.topics.map(topic => {
              const topicQuestions = questions.filter(q => q.subject === subject.id && q.chapterId === topic.slug && eligible(q));
              const completed = new Set(history.filter(result => topicQuestions.some(q => q.id === result.questionId)).map(result => result.questionId)).size;
              return <button type="button" key={topic.slug} className="mst-topic" aria-pressed={chapterId === topic.slug} onClick={() => setChapterId(topic.slug)}><strong>{topic.title}</strong><span>{topicQuestions.length} {topicQuestions.length === 1 ? "question" : "questions"}{topicQuestions.length > 0 ? ` · ${completed} completed` : ""}</span></button>;
            })}
          </div>
        </div>
        {chapter && <p className="mst-availability">{available.length ? `${available.length} verified question${available.length === 1 ? "" : "s"} available.` : "The Data Representation questions are not available yet."}</p>}
        {chapterHistory.length > 0 && <p className="mst-small">Chapter performance: {chapterHistory.length} completed {chapterHistory.length === 1 ? "attempt" : "attempts"} · {Math.round(chapterHistory.reduce((sum, result) => sum + Number(result.score || 0), 0) / chapterHistory.reduce((sum, result) => sum + result.maxMarks, 0) * 100)}% of marks earned</p>}
        {attempt && question && <p className="mst-small">Your current question in {questionChapter?.title} is saved on this device.</p>}
        <div className="mst-actions"><button className="mst-primary" disabled={!available.length} onClick={() => { if (canResumeSelectedBank) { setBrowsing(false); setNotice(""); return; } if (attempt && !window.confirm("Start a different question set? Your current question will be replaced.")) return; if (available[0]?.format === "multiple-choice") startMultipleChoice(available); else { setAttempt(null); setSession(null); const choice = available[Math.floor(Math.random() * available.length)]; if (choice) { setAttempt(fresh(choice.id)); setBrowsing(false); setNotice(""); } } }}>{canResumeSelectedBank ? "Resume Practice" : "Start Practice"}</button>{attempt && question && <button className="mst-secondary" onClick={() => { setSubjectId(question.subject); setChapterId(question.chapterId); setBrowsing(false); setNotice(""); }}>Return to Current Question</button>}</div>
      </section>}
      {attempt && !browsing && question && questionSubject && questionChapter && <>
        <button className="mst-text mst-back" onClick={() => { setSubjectId(question.subject); setChapterId(question.chapterId); setBrowsing(true); setNotice(""); }}>← Back to chapters</button>
        <section className="mst-card mst-question"><p className="mst-eyebrow">{questionSubject.title} · {question.syllabusCode} · {questionChapter.title}</p><h2>Question {question.question}</h2><p>Cambridge IGCSE {questionSubject.title} ({question.syllabusCode}), {question.session} {question.year}, Paper {question.paper[0]}, variant {question.paper.slice(1)} · {question.marks} {question.marks === 1 ? "mark" : "marks"}</p>
          {link(question.questionPaperUrl, question.questionPage) ? <a className="mst-link" target="_blank" rel="noopener noreferrer" href={link(question.questionPaperUrl, question.questionPage)}>Open Original Question <ExternalLink size={15} /></a> : <p>Original question paper link unavailable.</p>}<p className="mst-small">Open the paper and find question {question.question}. PDF page links depend on your browser. If a link is unavailable, please try again later.</p>
        </section>
        {question.format === "multiple-choice" ? <MultipleChoice question={question} answer={attempt.answer} score={attempt.score} stage={attempt.stage} progress={session} onSelect={answer => update({ answer })} onSubmit={submitChoice} onNext={() => startMultipleChoice(questions.filter(q => eligible(q) && q.format === "multiple-choice" && q.subject === question.subject && q.chapterId === question.chapterId), true)} onChapter={() => { setSubjectId(question.subject); setChapterId(question.chapterId); setBrowsing(true); setNotice(""); }} onFinish={() => { setAttempt(null); setSession(null); setNotice("Practice finished."); }} /> : attempt.stage === "answer" ? <section className="mst-card"><div className="mst-row"><h2>Your answer</h2><span className="mst-small">{attempt.answer.trim() ? attempt.answer.trim().split(/\s+/).length : 0} words</span></div><p>Use separate lines or numbers for multiple parts. Your draft is saved on this device.</p><label className="mst-sr" htmlFor="mst-answer">Your answer</label><textarea id="mst-answer" rows={10} value={attempt.answer} onChange={e => update({ answer: e.target.value })} placeholder="Write your answer here…" />
          <div className="mst-actions"><button className="mst-primary" disabled={!attempt.answer.trim()} onClick={() => update({ stage: "review" })}>Submit Answer</button><button className="mst-secondary" onClick={() => { if (window.confirm("Clear your answer?")) update({ answer: "" }); }}>Reset answer</button><button className="mst-text" onClick={() => { if (window.confirm("Reveal the mark scheme without submitting an answer?")) update({ stage: "review" }); }}>Skip and reveal</button></div>
        </section> : <><div className="mst-review"><section className="mst-card"><div className="mst-row"><h2>Your answer</h2><button className="mst-text" onClick={() => update({ stage: "answer" })}>Edit</button></div><p className="mst-answer">{attempt.answer || "No answer submitted."}</p></section><section className="mst-card"><h2>Official Mark Scheme</h2><p>Open the original marking guidance for this exact paper and question.</p><a className="mst-link" target="_blank" rel="noopener noreferrer" href={link(question.markSchemeUrl, question.markSchemePage)}>View Original Mark Scheme <ExternalLink size={15} /></a><p className="mst-small">The document is hosted by PapaCambridge. If unavailable, try again later.</p></section></div>
          <section className="mst-card"><p className="mst-eyebrow">SELF-MARKING</p><h2>Reflect and improve</h2><div className="mst-score"><label htmlFor="mst-score">Marks awarded</label><input id="mst-score" type="number" min="0" max={question.marks} step="1" value={attempt.score} onChange={e => update({ score: e.target.value })} /><strong>{attempt.score || "—"} / {question.marks} marks</strong>{attempt.score !== "" && Number(attempt.score) >= 0 && Number(attempt.score) <= question.marks && <span>{Math.round(Number(attempt.score) / question.marks * 100)}%</span>}</div>
            <label className="mst-field">What did I miss?<textarea rows={3} value={attempt.missed} onChange={e => update({ missed: e.target.value })} /></label><label className="mst-field">What should I remember next time? <span>(optional)</span><textarea rows={3} value={attempt.remember} onChange={e => update({ remember: e.target.value })} /></label><label className="mst-check"><input type="checkbox" checked={attempt.understood} onChange={e => update({ understood: e.target.checked })} /> I understand the correct answer.</label>
            <div className="mst-actions"><button className="mst-primary" disabled={attempt.score === ""} onClick={finish}>Save result</button><button className="mst-secondary" onClick={() => start(questions.filter(q => eligible(q) && q.format !== "multiple-choice" && q.subject === question.subject && q.chapterId === question.chapterId), question.id)}>Try Another Question</button><button className="mst-secondary" onClick={() => start(questions.filter(q => eligible(q) && q.format !== "multiple-choice" && q.subject === question.subject && q.chapterId === question.chapterId))}>Practise This Chapter Again</button><button className="mst-text" onClick={() => { if (!window.confirm("Choose another chapter? Save your result first if you want to keep it in practice history.")) return; setSubjectId(question.subject); setChapterId(question.chapterId); setAttempt(null); setNotice(""); }}>Choose Another Chapter</button></div>
          </section></>}
        <p className="mst-attribution">Original examination material: Cambridge International Education. Past-paper documents available through PapaCambridge. Themiteus Prep is an independent study platform and is not affiliated with, endorsed by, sponsored by, or approved by either organisation.</p>
      </>}
    </motion.div>
    <section className="mst-history" aria-labelledby="mst-history"><h2 id="mst-history">Practice history</h2><p>{scopeIdentity().startsWith("account:") ? "Practice history syncs to your account when online." : "Practice history is saved on this device."}</p>{visibleHistory.length === 0 ? <p className="mst-small">Your saved attempts will appear here.</p> : visibleHistory.map((result, index) => { const q = questions.find(item => item.id === result.questionId); return <details className="mst-history-item" key={`${result.completedAt}-${index}`}><summary>{result.chapter} · Question {q?.question ?? result.questionId} <strong>{result.score} / {result.maxMarks}</strong></summary><p className="mst-small">{new Date(result.completedAt).toLocaleString()}</p><h3>Your answer</h3><p className="mst-answer">{result.answer || "No answer submitted."}</p>{result.correctAnswer && <p>Correct answer: <strong>{result.correctAnswer}</strong></p>}{result.subject && <p className="mst-small">Subject: {subjects.find(s => s.id === result.subject)?.title ?? result.subject}</p>}{q?.format !== "multiple-choice" && !result.correctAnswer && <><h3>What did I miss?</h3><p className="mst-answer">{result.missed || "—"}</p><h3>Remember next time</h3><p className="mst-answer">{result.remember || "—"}</p></>}{q && <div className="mst-actions"><a className="mst-link" target="_blank" rel="noopener noreferrer" href={link(q.questionPaperUrl, q.questionPage)}>Original question <ExternalLink size={15} /></a><a className="mst-link" target="_blank" rel="noopener noreferrer" href={link(q.markSchemeUrl, q.markSchemePage)}>Original mark scheme <ExternalLink size={15} /></a></div>}</details>; })}</section>
  </main>;
}
