import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseAboutMarkdown, selectAboutSections } from "../app/about-us/about-markdown.ts";

for (const language of ["en", "ru", "az"]) {
  test(`About Us ${language} source parses and identifies statistics and challenges`, () => {
    const filename = `content/about-us${language === "en" ? "" : `.${language}`}.md`;
    const content = selectAboutSections(parseAboutMarkdown(readFileSync(filename, "utf8")));
    assert.equal(content.stats.items.length, 3);
    assert.ok(content.stats.items.every(item => /^\d/.test(item.title)));
    assert.equal(content.challenge.items.length, 3);
    assert.ok(content.challenge.items.every(item => !/^\d/.test(item.title)));
    assert.equal(content.team.items.length, 2);
  });
}
