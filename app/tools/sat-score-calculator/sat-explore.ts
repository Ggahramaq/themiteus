import { estimateSection, normalize, type Difficulty, type Section } from "./sat-scoring";

export type Conversion = { correct: number; min: number; max: number; low: number; high: number };
/** Enumerate every valid module split; these are model scenarios, not official conversions. */
export function conversionRows(section: Section, difficulty: Difficulty): Conversion[] {
  const max = section === "reading" ? 27 : 22;
  return Array.from({ length: 2 * max + 1 }, (_, correct) => {
    const estimates = [];
    for (let a = Math.max(0, correct - max); a <= Math.min(max, correct); a++) estimates.push(estimateSection(section, a, correct - a, difficulty));
    return { correct, min: Math.min(...estimates.map(e => e.score)), max: Math.max(...estimates.map(e => e.score)), low: Math.min(...estimates.map(e => e.low)), high: Math.max(...estimates.map(e => e.high)) };
  });
}
export function planSection(section: Section, current: [number, number], target: number, difficulty: Difficulty) {
  const max = section === "reading" ? 27 : 22;
  const [a0, b0] = current.map(n => normalize(n, max));
  const scenarios = [];
  for (let a = a0; a <= max; a++) for (let b = b0; b <= max; b++) {
    const result = estimateSection(section, a, b, difficulty);
    if (result.score >= target) scenarios.push({ a, b, extra: a + b - a0 - b0, score: result.score, misses: 2 * max - a - b });
  }
  scenarios.sort((x, y) => x.extra - y.extra || x.score - y.score || x.a - y.a);
  return scenarios.slice(0, 3);
}
export function allocate(total: number, offset = 0): [number, number] {
  const target = Math.max(400, Math.min(1600, Math.round(total / 10) * 10));
  const reading = Math.max(200, Math.min(800, target - 200, Math.max(target - 800, Math.round((target / 2 - offset) / 10) * 10)));
  return [reading, target - reading];
}
// 2026 College Board Total Group report, page 10; percentages are rounded.
export const populationBands = [2, 13, 29, 28, 19, 9] as const;
// Same published 2026 Total Group report and population as the score bands.
export const populationMean = 1045;
