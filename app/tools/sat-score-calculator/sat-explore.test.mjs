import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import { estimateSection } from "./sat-scoring.ts";

// Compile only this module so Node's experimental TS loader can resolve its extensionless import.
const source = await readFile(new URL("./sat-explore.ts", import.meta.url), "utf8");
const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText.replace('"./sat-scoring"', JSON.stringify(new URL("./sat-scoring.ts", import.meta.url).href));
const { allocate, conversionRows, planSection, populationBands } = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);

test("allocations are valid and add to the requested score", () => {
  for (let total = 400; total <= 1600; total += 10) for (const offset of [-50, 0, 50]) {
    const [a,b] = allocate(total, offset); assert.equal(a+b, total); assert.ok(a >= 200 && a <= 800 && b >= 200 && b <= 800);
  }
});
test("conversion bounds contain every module split from the shared engine", () => {
  for (const [section,max] of [["reading",27],["math",22]]) for (const difficulty of ["auto","lower","higher"]) {
    const rows = conversionRows(section,difficulty);
    for (let a=0; a<=max; a++) for (let b=0; b<=max; b++) {
      const r=estimateSection(section,a,b,difficulty), row=rows[a+b];
      assert.ok(row.min <= r.score && r.score <= row.max && row.low <= r.low && row.high >= r.high);
    }
  }
});
test("planner paths preserve prior answers, meet targets and use minimum additional correct answers", () => {
  for (const section of ["reading","math"]) for (const difficulty of ["auto","lower","higher"]) for (const target of [400,600,750,800]) {
    const paths = planSection(section,[10,8],target,difficulty);
    for (const p of paths) { assert.ok(p.a >= 10 && p.b >= 8); assert.ok(estimateSection(section,p.a,p.b,difficulty).score >= target); assert.equal(p.extra,p.a+p.b-18); }
    if (paths.length) assert.ok(paths.every(p => p.extra >= paths[0].extra));
  }
});
test("reported grouped percentages are internally consistent", () => { assert.equal(populationBands.reduce((a,b)=>a+b,0),100); });
