import { scopedStorage } from "../lib/sync/scope";
import { examGroups, resourceHref } from "../exam-groups";
import { topics as biology } from "../revision-notes/biology/data";
import { topics as chemistry } from "../revision-notes/chemistry/data";
import { topics as physics } from "../revision-notes/physics/data";
import { topics as maths } from "../revision-notes/maths/data";
import { topics as english } from "../revision-notes/english/data";
import { topics as french } from "../revision-notes/french/data";
import { topics as economics } from "../revision-notes/economics/data";
import { topics as computerScience } from "../revision-notes/computer-science/data";
import { topics as dimMath } from "../revision-notes/dim/math/data";
import { topics as dimFrench } from "../revision-notes/dim/french/data";
import { topics as dimAzerbaijani } from "../revision-notes/dim/azerbaijan-language/data";

/** Local-only workspace data. The repository interface can be replaced by a server implementation. */
export type WorkspaceResource = {
  id: string;
  exam: "dim" | "igcse";
  subject: string;
  subjectName: string;
  kind: "revision-notes" | "past-papers";
  href: string;
  title: string;
};

const topics: Record<string, readonly { slug: string; title: string }[]> = {
  "igcse:biology": biology, "igcse:chemistry": chemistry, "igcse:physics": physics,
  "igcse:maths": maths, "igcse:english": english, "igcse:french": french,
  "igcse:economics": economics, "igcse:computer-science": computerScience,
  "dim:math": dimMath, "dim:french": dimFrench, "dim:azerbaijan-language": dimAzerbaijani,
};

export const workspaceResources: WorkspaceResource[] = examGroups.flatMap((group) => {
  if (group.slug !== "dim" && group.slug !== "igcse") return [];
  const exam = group.slug;
  return group.subjects.flatMap((subject) => {
    const kinds: WorkspaceResource["kind"][] = [];
    if (subject.revisionNotesAvailable) kinds.push("revision-notes");
    if (subject.pastPapersAvailable) kinds.push("past-papers");
    return kinds.flatMap((kind) => {
      const base = {
      id: `${exam}:${subject.slug}:${kind}`,
      exam,
      subject: subject.slug,
      subjectName: subject.name,
      kind,
      href: resourceHref(kind, group, subject),
      title: subject.name,
      };
      if (kind !== "revision-notes") return [base];
      return [base, ...(topics[`${exam}:${subject.slug}`] ?? []).map((topic) => ({ ...base, id: `${base.id}:${topic.slug}`, title: topic.title, href: `${base.href}/${topic.slug}` }))];
    });
  });
});

export type StudyTask = {
  id: string;
  resourceId: string;
  title: string;
  date: string;
  minutes: number;
  completedAt?: string;
};

export type StudySession = {
  id: string;
  resourceId: string;
  startedAt: string;
  durationSeconds: number;
};

export type Mistake = {
  id: string;
  resourceId: string;
  questionReference: string;
  answer: string;
  correction: string;
  questionUrl?: string;
  reviewedAt?: string;
};

export type WorkspaceState = {
  version: 1;
  name: string;
  onboardingComplete: boolean;
  exam: "dim" | "igcse" | null;
  subjects: string[];
  prioritySubjects: string[];
  examDates: Record<string, string>;
  dailyGoalMinutes: number;
  tasks: StudyTask[];
  sessions: StudySession[];
  mistakes: Mistake[];
  bookmarks: string[];
  shortcuts: string[];
};

export const emptyWorkspace = (): WorkspaceState => ({
  version: 1,
  name: "",
  onboardingComplete: false,
  exam: null,
  subjects: [],
  prioritySubjects: [],
  examDates: {},
  dailyGoalMinutes: 30,
  tasks: [],
  sessions: [],
  mistakes: [],
  bookmarks: [],
  shortcuts: [],
});

export interface WorkspaceRepository {
  load(): WorkspaceState;
  save(state: WorkspaceState): void;
}

const storageKey = "themiteus-learning-workspace-v1";

/** Append idempotently without replacing a malformed or unreadable workspace. */
export function appendStudySession(session:StudySession,storage:Pick<Storage,"getItem"|"setItem">=scopedStorage):void {
  const raw=storage.getItem(storageKey);
  const value:unknown=raw===null?emptyWorkspace():JSON.parse(raw);
  if(!value || typeof value!=="object" || Array.isArray(value) || (value as {version?:unknown}).version!==1 || !Array.isArray((value as {sessions?:unknown}).sessions))throw new Error("Cannot record a session in an invalid workspace");
  const current=value as WorkspaceState;
  if(current.sessions.some(item=>item && item.id===session.id))return;
  storage.setItem(storageKey,JSON.stringify({...current,sessions:[...current.sessions,session]}));
}

export const localWorkspaceRepository: WorkspaceRepository = {
  load() {
    if (typeof window === "undefined") return emptyWorkspace();
    try {
      const raw = scopedStorage.getItem(storageKey);
      if (!raw) return emptyWorkspace();
      const data: unknown = JSON.parse(raw);
      if (!data || typeof data !== "object" || (data as { version?: unknown }).version !== 1) return emptyWorkspace();
      const saved = data as Partial<WorkspaceState>;
      return {
        ...emptyWorkspace(),
        ...saved,
        examDates: saved.examDates && typeof saved.examDates === "object" ? saved.examDates : {},
        subjects: Array.isArray(saved.subjects) ? saved.subjects : [],
        prioritySubjects: Array.isArray(saved.prioritySubjects) ? saved.prioritySubjects : [],
        tasks: Array.isArray(saved.tasks) ? saved.tasks : [],
        sessions: Array.isArray(saved.sessions) ? saved.sessions : [],
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes : [],
        bookmarks: Array.isArray(saved.bookmarks) ? saved.bookmarks : [],
        shortcuts: Array.isArray(saved.shortcuts) ? saved.shortcuts : [],
      };
    } catch {
      return emptyWorkspace();
    }
  },
  save(state) {
    scopedStorage.setItem(storageKey, JSON.stringify(state));
  },
};
