import assert from "node:assert/strict";
import test from "node:test";
import { previewGuestMigration } from "../app/dashboard/guest-migration.ts";

const empty = () => ({ version: 1, name: "", onboardingComplete: false, exam: null, subjects: [], prioritySubjects: [], examDates: {}, dailyGoalMinutes: 30, tasks: [], sessions: [], mistakes: [], bookmarks: [], shortcuts: [] });
test("preserves guest records and deduplicates identical records", () => {
  const account = empty(); const guest = empty();
  account.bookmarks = ["a"]; guest.bookmarks = ["a", "b"];
  account.tasks = [{ id: "one", resourceId: "r", title: "Read", date: "2026-12-27", minutes: 15 }];
  guest.tasks = [{ ...account.tasks[0] }, { id: "two", resourceId: "r", title: "Practise", date: "2026-12-28", minutes: 30 }];
  const preview = previewGuestMigration(account, guest);
  assert.deepEqual(preview.merged.bookmarks, ["a", "b"]);
  assert.deepEqual(preview.merged.tasks.map((x) => x.id), ["one", "two"]);
  assert.deepEqual(preview.conflicts, []);
  assert.equal(account.tasks.length, 1);
});
test("exposes conflicts instead of silently discarding different versions", () => {
  const account = empty(); const guest = empty();
  account.name = "A"; guest.name = "B";
  account.examDates.physics = "2027-05-01"; guest.examDates.physics = "2027-06-01";
  account.tasks = [{ id: "one", resourceId: "r", title: "Read", date: "2026-12-27", minutes: 15 }];
  guest.tasks = [{ ...account.tasks[0], title: "Different" }];
  const preview = previewGuestMigration(account, guest);
  assert.deepEqual(preview.conflicts.map((x) => x.field), ["examDates:physics", "name", "tasks:one"]);
  assert.equal(preview.conflicts[2].guestValue.title, "Different");
});
