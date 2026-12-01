// Exercise archive filtering and ordering with the real local index, without a server.
import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import ts from "typescript";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const papers = JSON.parse(fs.readFileSync(new URL("../app/past-papers/papers.json", import.meta.url), "utf8"));
const source = fs.readFileSync(new URL("../app/past-papers/paper-archive.tsx", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
const initial = { year: "", session: "", code: "", paper: "", variant: "", type: "", query: "", sort: "newest" };
const biology = papers.filter(p => p.subject === "biology");
assert.ok(biology.length > 0, "Biology needs at least one indexed resource");
function render(filters, data = papers) {
  const exports = {};
  const react = { ...React, useState: () => [{ ...initial, ...filters }, () => {}], useMemo: fn => fn() };
  const mocked = name => {
    if (name === "react") return react;
    if (name === "next/link") return { __esModule: true, default: ({ children, ...props }) => React.createElement("a", props, children) };
    if (name === "lucide-react") return { ExternalLink: () => null };
    if (name === "../site-header") return { __esModule: true, default: () => null };
    if (name === "../i18n/language") return { useLanguage: () => ({ language: "en", t: s => s }) };
    if (name === "./translations") return { archiveTranslations: {} };
    if (name === "./paper-data") return { papers: data, paperSubjects: { biology: { name: "Biology", sources: [{ code: "0610", url: "https://pastpapers.papacambridge.com/" }] } } };
    if (name.endsWith(".css")) return {};
    return require(name);
  };
  vm.runInNewContext(js, { exports, require: mocked });
  return renderToStaticMarkup(React.createElement(exports.default, { subject: "biology" }));
}
const sample = biology.find(p => p.type === "qp" && p.paper && p.variant);
assert.ok(sample, "Need an indexed question paper with paper and variant");
const filtered = render({ year: String(sample.year), session: sample.session, code: sample.code, paper: String(sample.paper), variant: String(sample.variant), type: "qp", query: sample.filename });
assert.ok(filtered.includes(sample.filename), "Combined filters must find the real document");
assert.ok(filtered.includes(sample.url), "The document URL must be present");
assert.ok(filtered.includes('target="_blank"') && filtered.includes('rel="noopener noreferrer"'), "External links must open securely");
assert.ok(render({ query: "no-such-exam-zzzz" }).includes("No past papers match your filters."));
const ascending = render({ sort: "paper-asc" });
const descending = render({ sort: "paper-desc" });
assert.ok(ascending.indexOf("<summary>Paper 1<") < ascending.indexOf("<summary>Paper 6<"));
assert.ok(descending.indexOf("<summary>Paper 6<") < descending.indexOf("<summary>Paper 1<"));
// A synthetic earlier year exercises chronological order; it is never written to the index.
const testData = [...papers, { ...sample, year: sample.year - 1, filename: "test-only.pdf", url: "https://example.invalid/test" }];
const chronological = render({ sort: "newest" }, testData);
assert.ok(chronological.indexOf(`<summary>${sample.year}<`) < chronological.indexOf(`<summary>${sample.year - 1}<`));
console.log(`Archive checks passed using ${biology.length} indexed Biology records.`);

