import test from "node:test";
import assert from "node:assert/strict";
import { streaks, minutesByDay, nextReviewDate, selectRecommendation, emptyLearningData } from "../app/dashboard/learning-data.ts";
const at = (day, seconds) => ({id:day,resourceId:"r",startedAt:`${day}T12:00:00`,durationSeconds:seconds});
test("streaks count only days with at least one recorded minute",()=>{ const sessions=[at("2026-12-20",60),at("2026-12-21",120),at("2026-12-23",59),at("2026-12-25",60),at("2026-12-26",60)]; assert.deepEqual(streaks(sessions,"2026-12-27"),{current:2,longest:2}); assert.equal(minutesByDay(sessions)["2026-12-23"],59); });
test("review intervals advance over calendar boundaries",()=>{assert.equal(nextReviewDate("2026-12-31",0),"2027-01-01"); assert.equal(nextReviewDate("2026-12-31",2),"2027-01-07");});
test("due review takes priority over mistakes and tasks",()=>{let data=emptyLearningData(); data.topics.r={resourceId:"r",confidence:2,note:"",reviews:0,nextReviewAt:"2026-12-26",updatedAt:""}; const state={mistakes:[{resourceId:"m"}],tasks:[{id:"t",resourceId:"p",date:"2026-12-27",minutes:15}]}; assert.equal(selectRecommendation(state,data,"2026-12-27",30).reason,"review");});

test("the local repository round-trips notes, goals and paper history", async () => {
  const { learningStore, learningStorageKey } = await import("../app/dashboard/learning-data.ts");
  const memory = new Map();
  globalThis.localStorage = { getItem: (key) => memory.get(key) ?? null, setItem: (key, value) => memory.set(key, value) };
  globalThis.window = { localStorage: globalThis.localStorage, dispatchEvent: () => true };
  const data = emptyLearningData(); data.weeklyGoalMinutes=180;
  data.topics.r={resourceId:"r",confidence:2,note:"remember this",reviews:1,nextReviewAt:"2026-12-30",updatedAt:"2026-12-27T12:00:00Z"};
  data.papers=[{id:"p",resourceId:"r",reference:"Paper 2",score:30,total:40,grade:"",completedAt:"2026-12-27T12:00:00Z"}];
  learningStore.save(data);
  assert.ok(memory.has(learningStorageKey));
  assert.equal(learningStore.load().topics.r.note,"remember this");
  assert.equal(learningStore.load().papers[0].score,30);
  assert.equal(learningStore.load().weeklyGoalMinutes,180);
  delete globalThis.localStorage; delete globalThis.window;
});
test("recommends a weak topic when no earlier review or mistake is pending",()=>{const data=emptyLearningData();data.topics.r={resourceId:"r",confidence:1,note:"",reviews:0,updatedAt:"2026-12-20"};const state={mistakes:[],tasks:[],examDates:{}};assert.equal(selectRecommendation(state,data,"2026-12-27",15).reason,"weak");});
test("prioritizes suitable tasks for nearer examinations",()=>{const state={mistakes:[],examDates:{biology:"2027-01-15",physics:"2027-03-01"},tasks:[{id:"p",resourceId:"igcse:physics:revision-notes",date:"2026-12-27",minutes:15},{id:"b",resourceId:"igcse:biology:revision-notes",date:"2026-12-27",minutes:15}]};assert.equal(selectRecommendation(state,emptyLearningData(),"2026-12-27",15).taskId,"b");});
