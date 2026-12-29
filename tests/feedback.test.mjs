import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { feedbackConfig, feedbackEmail, feedbackErrors, parseFeedback } from "../app/lib/feedback.ts";
import { roadmap } from "../app/roadmap/roadmap-data.ts";
import { feedbackCopy } from "../app/feedback/feedback-copy.ts";
import ru from "../app/i18n/ru.ts";
import az from "../app/i18n/az.ts";

const valid = { type: "idea", message: "Please add more physics questions.", name: "", email: "", publish: false };
const env = { RESEND_API_KEY: "key", RESEND_FROM_EMAIL: "Site <site@example.test>", FEEDBACK_TO_EMAIL: "team@example.test" };

test("feedback input is validated and trimmed", () => {
  assert.deepEqual(parseFeedback({ ...valid, message: `  ${valid.message}  ` }), valid);
  for (const bad of [null, [], "text", {}, { ...valid, type: "other" }, { ...valid, message: "short" }, { ...valid, message: "x".repeat(2001) }, { ...valid, email: "nope" }, { ...valid, email: "a@b.test\r\nBcc: c@d.test" }, { ...valid, name: "A\nB" }, { ...valid, publish: "yes" }]) assert.equal(parseFeedback(bad), null);
});

test("publishing a review needs a name, and only reviews can be published", () => {
  assert.deepEqual(feedbackErrors({ ...valid, type: "review", publish: true }), ["name"]);
  assert.equal(parseFeedback({ ...valid, type: "review" })?.publish, false);
  assert.equal(parseFeedback({ ...valid, publish: true })?.publish, false);
});

test("feedback email goes only to the configured address", () => {
  for (const key of Object.keys(env)) assert.equal(feedbackConfig({ ...env, [key]: undefined }), null);
  assert.equal(feedbackConfig({ ...env, FEEDBACK_TO_EMAIL: "a@b.test, c@d.test" }), null);
  const config = feedbackConfig(env);
  const mail = feedbackEmail({ ...valid, type: "review", name: "Test", email: "reader@example.test", publish: true }, config);
  assert.deepEqual(mail.to, ["team@example.test"]);
  assert.equal(mail.reply_to, "reader@example.test");
  assert.match(mail.text, /May be published: yes/);
  assert.equal("reply_to" in feedbackEmail(valid, config), false);
});

test("community pages are translated into every language", () => {
  for (const item of Object.values(roadmap).flat()) for (const language of ["en", "ru", "az"]) assert.ok(item[language].title && item[language].body);
  assert.deepEqual(Object.keys(feedbackCopy.ru), Object.keys(feedbackCopy.en));
  assert.deepEqual(Object.keys(feedbackCopy.az), Object.keys(feedbackCopy.en));
  const header = readFileSync(new URL("../app/site-header.tsx", import.meta.url), "utf8");
  const items = header.match(/const community[\s\S]*?\n\];/)[0];
  for (const [, text] of items.matchAll(/(?:title|description): "([^"]+)"/g)) assert.ok(ru[text] && az[text], text);
});
