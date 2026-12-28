import type { WorkspaceState } from "./workspace-data";

type NamedRecord = { id: string };
export type MigrationConflict = {
  field: string;
  accountValue: unknown;
  guestValue: unknown;
};
export type GuestMigrationPreview = { merged: WorkspaceState; conflicts: MigrationConflict[] };

// Preview only. The caller must resolve every conflict and persist successfully
// before deleting guest data. No storage or network calls happen here.
export function previewGuestMigration(account: WorkspaceState, guest: WorkspaceState): GuestMigrationPreview {
  const conflicts: MigrationConflict[] = [];
  const same = (a: unknown, b: unknown) => canonical(a) === canonical(b);
  const choose = <T>(field: string, remote: T, local: T, empty: (value: T) => boolean): T => {
    if (same(remote, local) || empty(local)) return remote;
    if (empty(remote)) return local;
    conflicts.push({ field, accountValue: remote, guestValue: local });
    return remote;
  };
  const combine = <T extends NamedRecord>(field: string, remote: T[], local: T[]): T[] => {
    const result = remote.slice();
    const byId = new Map(result.map((item) => [item.id, item]));
    for (const item of local) {
      const existing = byId.get(item.id);
      if (!existing) { result.push(item); byId.set(item.id, item); }
      else if (!same(existing, item)) conflicts.push({ field: `${field}:${item.id}`, accountValue: existing, guestValue: item });
    }
    return result;
  };
  const unique = (a: string[], b: string[]) => [...new Set([...a, ...b])];
  const examDates = { ...account.examDates };
  for (const [subject, date] of Object.entries(guest.examDates)) {
    examDates[subject] = choose(`examDates:${subject}`, account.examDates[subject] ?? "", date, (value) => value === "");
  }
  return {
    merged: {
      ...account,
      name: choose("name", account.name, guest.name, (value) => !value.trim()),
      exam: choose("exam", account.exam, guest.exam, (value) => value === null),
      dailyGoalMinutes: choose("dailyGoalMinutes", account.dailyGoalMinutes, guest.dailyGoalMinutes, () => false),
      onboardingComplete: account.onboardingComplete || guest.onboardingComplete,
      subjects: unique(account.subjects, guest.subjects),
      prioritySubjects: unique(account.prioritySubjects, guest.prioritySubjects),
      bookmarks: unique(account.bookmarks, guest.bookmarks),
      shortcuts: unique(account.shortcuts, guest.shortcuts),
      examDates,
      tasks: combine("tasks", account.tasks, guest.tasks),
      sessions: combine("sessions", account.sessions, guest.sessions),
      mistakes: combine("mistakes", account.mistakes, guest.mistakes),
    },
    conflicts,
  };
}

function canonical(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.entries(value).filter(([, item]) => item !== undefined).sort(([a], [b]) => a.localeCompare(b)).map(([key, item]) => `${JSON.stringify(key)}:${canonical(item)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? "undefined";
}
