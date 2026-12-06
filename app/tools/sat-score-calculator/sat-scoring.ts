/** Provisional model v1.0. This is not College Board's IRT scoring model.
 * Sources: https://satsuite.collegeboard.org/scores/what-scores-mean/how-scores-calculated
 * https://blog.collegeboard.org/why-is-my-sat-score-lower-than-i-expected
 * The curve is hand-selected, not fitted to a representative digital-test dataset.
 * The 50%/80% routing bands, route adjustment, and scenario spread are assumptions.
 * The two published Math examples (30/44 -> 590, 32/44 -> 530) show why raw
 * counts cannot validate a unique conversion. Paper practice tables are nonadaptive
 * and have different lengths, so they are not treated as digital conversion data.
 */
export type Difficulty = "auto" | "lower" | "higher";
export type Section = "reading" | "math";
export type Estimate = { score: number; low: number; high: number; routing: "lower" | "uncertain" | "higher" };

const anchors: Record<Section, readonly (readonly [number, number])[]> = {
  reading: [[0, 200], [.25, 340], [.5, 455], [.7, 565], [.85, 665], [1, 800]],
  math: [[0, 200], [.25, 330], [.5, 450], [.7, 560], [.85, 670], [1, 800]],
};
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n));
export function normalize(value: number, max: number) { return Number.isFinite(value) ? clamp(Math.round(value), 0, max) : 0; }
export function toCorrect(value: number, max: number, mode: "correct" | "incorrect") { const v = normalize(value, max); return mode === "correct" ? v : max - v; }
const round = (value: number) => clamp(Math.round(value / 10) * 10, 200, 800);
function curve(section: Section, x: number) {
  const points = anchors[section];
  for (let i = 1; i < points.length; i++) {
    const [x2, y2] = points[i]; const [x1, y1] = points[i - 1];
    if (x <= x2) return y1 + (y2 - y1) * (x - x1) / (x2 - x1);
  }
  return 800;
}
function scenario(section: Section, fraction: number, route: number, variation: number) {
  const x = clamp(fraction, 0, 1);
  return curve(section, x) + (route * 25 + variation * 50) * 4 * x * (1 - x);
}
export function estimateSection(section: Section, first: number, second: number, choice: Difficulty = "auto"): Estimate {
  const max = section === "reading" ? 27 : 22;
  const a = normalize(first, max); const b = normalize(second, max);
  const routing = a / max < .5 ? "lower" : a / max > .8 ? "higher" : "uncertain";
  // Smooth automatic weighting prevents jumps at the indicator boundaries.
  const autoRoute = clamp((a / max - .5) / .3, 0, 1) * 2 - 1;
  const selected = choice === "auto" ? autoRoute : choice === "lower" ? -1 : 1;
  const scored = max - 2;
  const expected = (a + b) / (2 * max);
  const minFraction = (Math.max(0, a - 2) + Math.max(0, b - 2)) / (2 * scored);
  const maxFraction = (Math.min(a, scored) + Math.min(b, scored)) / (2 * scored);
  const score = round(scenario(section, expected, selected, 0));
  const routes = choice === "auto" ? [-1, 1] : [selected];
  const possible = routes.flatMap(route => [scenario(section, minFraction, route, -1), scenario(section, maxFraction, route, 1)]);
  return { score, low: Math.min(score, round(Math.min(...possible))), high: Math.max(score, round(Math.max(...possible))), routing };
}
