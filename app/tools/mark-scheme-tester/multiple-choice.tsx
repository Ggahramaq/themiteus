import { ExternalLink } from "lucide-react";
import type { PracticeQuestion } from "./questions";

type Props = { question: PracticeQuestion; answer: string; score: string; stage: "answer" | "review"; progress: { attempted: string[]; correct: number; incorrect: number } | null; onSelect: (answer: string) => void; onSubmit: () => void; onNext: () => void; onChapter: () => void; onFinish: () => void };

export default function MultipleChoice({ question, answer, score, stage, progress, onSelect, onSubmit, onNext, onChapter, onFinish }: Props) {
  let markLink = "";
  try { const url = new URL(question.markSchemeUrl); if (url.protocol === "https:") markLink = url.hash ? question.markSchemeUrl : `${question.markSchemeUrl}#page=${question.markSchemePage}`; } catch { /* Show the unavailable state below. */ }
  return <>
    {question.topic && <p className="mst-small">Topic: {question.topic} (see the original paper for the question).</p>}
    {question.attribution && <p className="mst-small">Original question from {question.attribution}</p>}
    {progress && <p className="mst-session">Questions attempted: {progress.attempted.length} · Correct: {progress.correct} · Incorrect: {progress.incorrect} · Marks: {progress.correct} / {progress.attempted.length} · Accuracy: {progress.attempted.length ? Math.round(progress.correct / progress.attempted.length * 100) : 0}%</p>}
    {stage === "answer" ? <section className="mst-card"><h2>Your answer</h2><p>Read the answer options in the original paper, then select one.</p><fieldset className="mst-options"><legend className="mst-sr">Choose an answer</legend>{["A", "B", "C", "D"].map(option => <label key={option} className={answer === option ? "selected" : ""}><input type="radio" name="multiple-choice-answer" value={option} checked={answer === option} onChange={() => onSelect(option)} />{option}</label>)}</fieldset><div className="mst-actions"><button className="mst-primary" disabled={!answer} onClick={onSubmit}>Submit Answer</button></div></section> : <section className="mst-card"><h2>Answer review</h2><p className={score === String(question.marks) ? "mst-correct" : "mst-incorrect"}>{score === String(question.marks) ? "Correct" : "Incorrect"}</p><p>Your answer: <strong>{answer}</strong><br />Correct answer: <strong>{question.answer}</strong><br />Score: <strong>{score} / {question.marks}</strong></p>{markLink ? <a className="mst-link" target="_blank" rel="noopener noreferrer" href={markLink}>Open Original Mark Scheme <ExternalLink size={15} /></a> : <p>Original mark scheme link unavailable.</p>}<div className="mst-actions"><button className="mst-primary" onClick={onNext}>Next Question</button><button className="mst-secondary" onClick={onChapter}>Choose Another Chapter</button><button className="mst-text" onClick={onFinish}>Finish Practice</button></div></section>}
  </>;
}
