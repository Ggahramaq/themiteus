// Check the authored Markdown and rendered content without requiring a web server.
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const compile = (file, mocks = {}) => {
  const source = fs.readFileSync(new URL(file, import.meta.url), "utf8");
  const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
  const exports = {};
  vm.runInNewContext(js, { exports, require: name => name in mocks ? mocks[name] : require(name) });
  return exports;
};
const { parseAboutMarkdown } = compile("../app/about-us/about-markdown.ts");
const { InlineMarkdown } = compile("../app/about-us/inline-markdown.tsx");
let language = "en";
const { default: AboutContent, nextFounderOrder } = compile("../app/about-us/about-content.tsx", {
  "../i18n/language": { useLanguage: () => ({ language }) },
  "./inline-markdown": { InlineMarkdown },
});
const md = Object.fromEntries([ ["en", "../content/about-us.md"], ["ru", "../content/about-us.ru.md"], ["az", "../content/about-us.az.md"] ].map(([lang, path]) => [lang, fs.readFileSync(new URL(path, import.meta.url), "utf8")]));
const data = Object.fromEntries(Object.entries(md).map(([lang, text]) => [lang, parseAboutMarkdown(text)]));
let previousOrder = null;
const storage = { getItem: () => previousOrder, setItem: (_key, value) => { previousOrder = value; } };
assert.equal(nextFounderOrder(storage, () => 0.1), "original", "First visit can start in original order");
assert.equal(nextFounderOrder(storage, () => 0.1), "reversed", "Next visit reverses the previous order");
assert.equal(nextFounderOrder(storage, () => 0.9), "original", "Following visit reverses again");
previousOrder = null;
assert.equal(nextFounderOrder(storage, () => 0.9), "reversed", "First visit can start in reversed order");
assert.equal(nextFounderOrder({ getItem: () => { throw Error("blocked"); }, setItem: () => { throw Error("blocked"); } }, () => 0.9), "reversed", "Blocked storage still produces a stable visit order");
for (const lang of ["en", "ru", "az"]) {
  language = lang;
  const html = renderToStaticMarkup(React.createElement(AboutContent, { content: data }));
  assert.ok(html.includes(data[lang][0].title), `${lang} title should be rendered`);
  assert.equal(data[lang][6].items.length, 2, `${lang} should have two mythological figures`);
  assert.equal(data[lang][7].items.length, 2, `${lang} should have two team members`);
  assert.ok(data[lang][0].paragraphs.some(text => text.includes("{{founder1}}") && text.includes("{{founder2}}")), `${lang} should use shared founder placeholders`);
  for (const name of ["Huseyn Gahramanli", "Teymur Soltanov"]) assert.ok(html.includes(name), `${lang} should render ${name}`);
  for (const number of ["87", "58", "116"]) assert.ok(html.includes(number), `${lang} should include the official figures`);
  for (const statistic of data[lang][3].items) assert.ok(html.includes(`aria-label="${statistic.title}"`), `${lang} should expose the final statistic to screen readers`);
  assert.equal((html.match(/class="about-stat-animated"/g) || []).length, 3, `${lang} should render three animated statistics`);
  assert.equal((html.match(/class="about-stat-reserve"/g) || []).length, 3, `${lang} should reserve space for the final figures`);
  assert.ok(html.includes("about-statistics") && html.includes("about-timeline"));
}
language = "en";
const changed = md.en.replace("Two people. One mission.", "Education belongs to everyone.").replace("We are at an early stage. Our next steps are guided by what students need and what we learn from testing.", "New paragraph with **bold**, *italic* and [a link](https://example.com).");
const changedData = { ...data, en: parseAboutMarkdown(changed) };
const html = renderToStaticMarkup(React.createElement(AboutContent, { content: changedData }));
assert.ok(html.includes("Education belongs to everyone."));
assert.ok(html.includes("<strong>") && html.includes("<em>") && html.includes('href="https://example.com"'));
assert.ok(!html.includes("**bold**") && !html.includes("*italic*"));
const unsafe = renderToStaticMarkup(React.createElement(InlineMarkdown, { text: "[bad](javascript:alert)" }));
assert.ok(!unsafe.includes("href="), "Unsafe URLs should not become links");
assert.throws(() => parseAboutMarkdown("# Missing sections"), /Invalid About Us Markdown/);
console.log("About Us Markdown checks passed for all three languages, edits, formatting and unsafe links.");
