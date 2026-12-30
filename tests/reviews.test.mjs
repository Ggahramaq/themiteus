import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseReview, reviewErrors, reviewExams, reviewLimits, reviewRoles, toPublicReviews } from "../app/lib/reviews.ts";
import { handleReview, reviewDatabase, reviewNotice, reviewSubmissions } from "../app/lib/review-handler.ts";
import { reviewDate, reviewExcerpt, reviewsCopy } from "../app/reviews/reviews-copy.ts";
import { reviewFormCopy } from "../app/feedback/review-form-copy.ts";
import { feedbackPageCopy } from "../app/feedback/feedback-page-copy.ts";

const valid = { rating: 2, name: " Aylin ", role: "student", exam: "igcse", message: "  The notes were too short for me.  ", consent: true, website: "" };
const row = { display_name: "Aylin", role: "student", exam: "igcse", rating: 1, body: "Did not help me.", published_on: "2026-12-30" };
const env = { NODE_ENV: "production", VERCEL: "1", REVIEWS_ENABLED: "1", REVIEWS_ABUSE_CONTROLS_READY: "1", NEXT_PUBLIC_SUPABASE_URL: "https://abcdefghijklmnopqrst.supabase.co", SUPABASE_SECRET_KEY: "sb_secret_test", FEEDBACK_RATE_SECRET: "x".repeat(43) };
const request = (body = valid, headers = {}) => new Request("https://themiteus.study/api/reviews", { method: "POST", headers: { origin: "https://themiteus.study", host: "themiteus.study", "content-type": "application/json", "x-vercel-forwarded-for": "192.0.2.5", ...headers }, body: JSON.stringify(body) });

test("accepts honest negative reviews and keeps only the documented fields", () => {
  assert.deepEqual(parseReview(valid), { rating: 2, name: "Aylin", role: "student", exam: "igcse", message: "The notes were too short for me." });
  assert.equal(parseReview({ ...valid, name: "" })?.name, "");
  assert.equal(parseReview({ ...valid, rating: 1 })?.rating, 1);
});

test("rejects missing consent, bad values, bots and contact details", () => {
  for (const change of [{ consent: false }, { consent: "true" }, { rating: 0 }, { rating: 6 }, { rating: 4.5 }, { rating: "5" }, { rating: null }, { role: "" }, { role: "admin" }, { exam: "" }, { exam: "dim-9" }, { website: "bot" }, { website: undefined }, { email: "a@b.test" }, { status: "approved" }, { message: "short" }, { message: "a".repeat(2001) }, { message: "Write to me at a@b.test" }, { message: "Buy at https://spam.test now" }, { message: "hidden \u202e direction text" }, { name: "a".repeat(41) }, { name: "a@b.test" }, { name: "two\nlines" }]) assert.equal(parseReview({ ...valid, ...change }), null, JSON.stringify(change));
  for (const bad of [null, [], "text", {}]) assert.equal(parseReview(bad), null);
  assert.equal(parseReview({ ...valid, message: "a".repeat(2000) })?.message.length, 2000);
  assert.equal(parseReview({ ...valid, message: "😀".repeat(5) }), null);
  assert.deepEqual(reviewErrors({ rating: null, name: "", role: "", exam: "", message: "", consent: false }), ["rating", "role", "exam", "message", "consent"]);
});

test("public reviews carry no private columns", () => {
  assert.deepEqual(toPublicReviews([{ ...row, id: 7, status: "approved", created_at: "x", email: "a@b.test" }]), [{ rating: 1, name: "Aylin", role: "student", exam: "igcse", message: "Did not help me.", publishedOn: "2026-12-30" }]);
  assert.equal(toPublicReviews([{ ...row, display_name: null }])[0].name, "");
  assert.deepEqual(toPublicReviews([null, { ...row, rating: 9 }, { ...row, published_on: null }]), []);
  assert.deepEqual(toPublicReviews(null), []);
});

test("only a confirmed private save returns success", async () => {
  let called = 0;
  const save = async (bucket, review, database) => { called++; assert.match(bucket, /^[a-f0-9]{64}$/); assert.equal(review.rating, 2); assert.equal(database.secret, env.SUPABASE_SECRET_KEY); return "saved"; };
  assert.deepEqual(await handleReview(request(), env, save), { status: "saved", code: 200, notify: false });
  assert.equal((await handleReview(request(), env, async () => "saved_notify")).notify, true);
  assert.equal((await handleReview(request(), env, async () => "limited")).code, 429);
  assert.equal((await handleReview(request(), env, async () => null)).code, 503);
  assert.equal((await handleReview(request(), env, async () => { throw Error("offline"); })).code, 503);
  assert.equal((await handleReview(request({ ...valid, consent: false }), env, save)).code, 400);
  assert.equal((await handleReview(request(valid, { origin: "https://evil.invalid" }), env, save)).code, 403);
  assert.equal((await handleReview(request(valid, { "x-vercel-forwarded-for": "spoofed" }), env, save)).code, 503);
  assert.equal((await handleReview(request({ ...valid, website: "", message: "a".repeat(17000) }), env, save)).code, 400);
  for (const key of ["REVIEWS_ENABLED", "REVIEWS_ABUSE_CONTROLS_READY", "SUPABASE_SECRET_KEY", "FEEDBACK_RATE_SECRET"]) assert.equal((await handleReview(request(), { ...env, [key]: undefined }, save)).code, 503, key);
  assert.equal(called, 1);
});

test("submissions can be paused while published reviews stay visible", () => {
  const paused = { ...env, REVIEWS_ABUSE_CONTROLS_READY: undefined };
  assert.equal(reviewSubmissions(paused), null);
  assert.ok(reviewDatabase(paused));
  assert.equal(reviewSubmissions({ ...env, VERCEL: undefined }), null);
});

test("the team notice contains no review data", () => {
  const notice = reviewNotice({ from: "site@example.test", to: "team@example.test" });
  assert.deepEqual(Object.keys(notice), ["from", "to", "subject", "text"]);
  assert.deepEqual(notice.to, ["team@example.test"]);
});

test("every string is translated and free of em dashes", () => {
  const shape = (value) => typeof value !== "object" ? "text" : Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]));
  for (const copy of [reviewsCopy, reviewFormCopy, feedbackPageCopy]) {
    for (const language of ["ru", "az"]) assert.deepEqual(shape(copy[language]), shape(copy.en));
    assert.doesNotMatch(JSON.stringify(copy), /—/);
  }
  assert.equal(reviewDate("2026-12-30", "en"), "30 December 2026");
  assert.equal(reviewDate("2026-12-30", "az"), "30 dekabr 2026");
});

test("the migration keeps reviews private and moderation out of the API", () => {
  const sql = readFileSync(new URL("../supabase/migrations/202612300003_private_reviews.sql", import.meta.url), "utf8");
  assert.match(sql, /revoke all on themiteus_reviews_private\.reviews from public, anon, authenticated, service_role/);
  assert.doesNotMatch(sql, /grant [^;]*(anon|authenticated|approve_review|reject_review)/i);
  assert.equal((sql.match(/^grant /gm) ?? []).length, 2);
});

test("submissions remain pending and only approved reviews can be listed", () => {
  const sql = readFileSync(new URL("../supabase/migrations/202612300003_private_reviews.sql", import.meta.url), "utf8");
  assert.match(sql, /p_consent is not true/);
  assert.match(sql, /if per_ip > 5 then return 'limited'/);
  assert.match(sql, /if overall > 100 then return 'limited'/);
  assert.match(sql, /status text not null default 'pending'/);
  assert.match(sql, /where r\.status = 'approved'/);
  assert.match(sql, /revoke all on function public\.submit_private_review.*from public, anon, authenticated, service_role/i);
  assert.match(sql, /grant execute on function public\.submit_private_review.*to service_role/i);
  const route = readFileSync(new URL("../app/api/reviews/route.ts", import.meta.url), "utf8");
  assert.match(route, /rpc\("submit_private_review"/);
  assert.doesNotMatch(route, /submit_public_review/);
  const database = readFileSync(new URL("../app/lib/review-database.ts", import.meta.url), "utf8");
  assert.match(database, /cache: "no-store"/);
  assert.doesNotMatch(database, /"use cache"/);
});

test("the migration, the form and the page agree on every option", () => {
  const sql = readFileSync(new URL("../supabase/migrations/202612300003_private_reviews.sql", import.meta.url), "utf8");
  for (const list of [reviewRoles, reviewExams]) assert.equal(sql.split(`(${list.map((item) => `'${item}'`).join(",")})`).length, 3);
  assert.equal(sql.split(`between ${reviewLimits.minMessage} and ${reviewLimits.message}`).length, 3);
  assert.deepEqual(Object.keys(reviewsCopy.en.exams).sort(), [...reviewExams].sort());
  assert.deepEqual(Object.keys(reviewsCopy.en.roles).sort(), [...reviewRoles].sort());
});

test("only long reviews are shortened, at a word", () => {
  assert.equal(reviewExcerpt("Short and honest."), null);
  const excerpt = reviewExcerpt("word ".repeat(400).trim());
  assert.match(excerpt, /word\.\.\.$/);
  assert.ok(excerpt.length < 330);
});

test("/reviews links to the single review form", () => {
  const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
  assert.match(read("../app/reviews/reviews-content.tsx"), /"\/feedback\?mode=review"/);
  assert.doesNotMatch(read("../app/reviews/reviews-content.tsx"), /<form|\/api\/reviews/);
  assert.doesNotMatch(read("../app/feedback/private-feedback-form.tsx"), /\/api\/reviews/);
});
