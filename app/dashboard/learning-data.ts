import { matchesScopedKey, scopedStorage, scopeIdentity } from "../lib/sync/scope.ts";
import type { StudySession, StudyTask, WorkspaceState } from "./workspace-data";

export type TopicRecord = { resourceId: string; confidence: 1 | 2 | 3 | 4 | 5; completedAt?: string; note: string; reviews: number; nextReviewAt?: string; updatedAt: string };
export type PaperRecord = { id: string; resourceId: string; reference: string; score: number; total: number; grade: string; completedAt: string };
export type LearningData = { version: 1; updatedAt: string; weeklyGoalMinutes: number; topics: Record<string, TopicRecord>; papers: PaperRecord[] };
export const emptyLearningData = (): LearningData => ({ version: 1, updatedAt: "", weeklyGoalMinutes: 210, topics: {}, papers: [] });
export const learningStorageKey = "themiteus-learning-insights-v1";
const changeEvent = "themiteus-learning-insights-change";
let cached: LearningData | undefined;
let cachedScope = "";
const serverSnapshot = emptyLearningData();
export const learningStore = {
  load(): LearningData { try { const raw = scopedStorage.getItem(learningStorageKey); if (!raw) return emptyLearningData(); const data = JSON.parse(raw) as Partial<LearningData>; if (data.version !== 1) return emptyLearningData(); return { ...emptyLearningData(), ...data, topics: data.topics && typeof data.topics === "object" && !Array.isArray(data.topics) ? data.topics : {}, papers: Array.isArray(data.papers) ? data.papers : [] }; } catch { return emptyLearningData(); } },
  getSnapshot(): LearningData { const current=scopeIdentity(); if(cachedScope!==current){cached=undefined;cachedScope=current;} if (!cached) cached = learningStore.load(); return cached; },
  getServerSnapshot(): LearningData { return serverSnapshot; },
  subscribe(callback: () => void) { const storage = (event: StorageEvent) => { if (matchesScopedKey(event.key, learningStorageKey)) { cached = learningStore.load(); callback(); } }; window.addEventListener(changeEvent, callback); window.addEventListener("storage", storage); window.addEventListener("themiteus-data-scope", callback); return () => { window.removeEventListener(changeEvent, callback); window.removeEventListener("storage", storage); window.removeEventListener("themiteus-data-scope", callback); }; },
  save(data: LearningData) { const next = { ...data, updatedAt: new Date().toISOString() }; scopedStorage.setItem(learningStorageKey, JSON.stringify(next)); cached = next; window.dispatchEvent(new Event(changeEvent)); },
};
export function localDay(date: Date): string { return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`; }
export function dayOffset(day: string, offset: number): string { const d = new Date(`${day}T12:00:00`); d.setDate(d.getDate() + offset); return localDay(d); }
export function minutesByDay(sessions: StudySession[]): Record<string, number> { const result: Record<string, number> = {}; for (const session of sessions) { const date = new Date(session.startedAt); if (Number.isFinite(date.getTime()) && Number.isFinite(session.durationSeconds) && session.durationSeconds > 0) { const key = localDay(date); result[key] = (result[key] ?? 0) + session.durationSeconds; } } return result; }
export function streaks(sessions: StudySession[], today: string): { current: number; longest: number } { const active = new Set(Object.entries(minutesByDay(sessions)).filter(([, seconds]) => seconds >= 60).map(([day]) => day)); const sorted = [...active].sort(); let longest = 0, run = 0, previous = ""; for (const day of sorted) { run = previous && dayOffset(previous, 1) === day ? run + 1 : 1; longest = Math.max(longest, run); previous = day; } let cursor = active.has(today) ? today : dayOffset(today, -1), current = 0; while (active.has(cursor)) { current++; cursor = dayOffset(cursor, -1); } return { current, longest }; }
export function nextReviewDate(day: string, reviews: number): string { return dayOffset(day, [1, 3, 7, 14, 30][Math.min(Math.max(reviews, 0), 4)]); }
/** Apply only the fields edited in onboarding; activity can change while it is open. */
export function applyStudyPreferences(current: WorkspaceState, draft: WorkspaceState, additions: StudyTask[]): WorkspaceState {
  const planned = new Set(current.tasks.map((task) => task.resourceId));
  const newTasks = additions.filter((task) => {
    if (planned.has(task.resourceId)) return false;
    planned.add(task.resourceId);
    return true;
  });
  return { ...current, name: draft.name, exam: draft.exam, subjects: draft.subjects, prioritySubjects: draft.prioritySubjects, examDates: draft.examDates, dailyGoalMinutes: draft.dailyGoalMinutes, onboardingComplete: true, tasks: [...current.tasks, ...newTasks] };
}
export function selectRecommendation(state: WorkspaceState, data: LearningData, today: string, minutes: number, availableResources?: ReadonlySet<string>): { resourceId: string; reason: "review" | "mistakes" | "weak" | "plan"; taskId?: string } | null {
  const available = (id: string) => !availableResources || availableResources.has(id);
  const due = Object.values(data.topics).filter((t) => available(t.resourceId) && t.nextReviewAt && t.nextReviewAt <= today).sort((a,b) => (a.nextReviewAt ?? "").localeCompare(b.nextReviewAt ?? "") || a.confidence - b.confidence)[0];
  if (due) return { resourceId: due.resourceId, reason: "review" };
  const mistake = state.mistakes.find((m) => !m.reviewedAt && available(m.resourceId));
  if (mistake) return { resourceId: mistake.resourceId, reason: "mistakes" };
  const weak = Object.values(data.topics).filter((topic) => available(topic.resourceId) && topic.confidence <= 2 && (!topic.nextReviewAt || topic.nextReviewAt <= today)).sort((a,b) => a.confidence - b.confidence || a.updatedAt.localeCompare(b.updatedAt))[0];
  if (weak) return { resourceId: weak.resourceId, reason: "weak" };
  const examDate = (resourceId: string) => state.examDates[resourceId.split(":")[1]] || "9999-12-31";
  const tasks = state.tasks.filter((t) => available(t.resourceId) && !t.completedAt && t.date <= today).sort((a,b) => Number(a.minutes > minutes) - Number(b.minutes > minutes) || examDate(a.resourceId).localeCompare(examDate(b.resourceId)) || a.date.localeCompare(b.date));
  return tasks[0] ? { resourceId: tasks[0].resourceId, reason: "plan", taskId: tasks[0].id } : null;
}
