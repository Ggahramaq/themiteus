import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimateSection, normalize, toCorrect } from './sat-scoring.ts';

test('all combinations respect bounds, increments, ranges and monotonicity', () => {
  for (const [section, max] of [['reading', 27], ['math', 22]]) {
    for (const choice of ['auto', 'lower', 'higher']) {
      for (let a = 0; a <= max; a++) for (let b = 0; b <= max; b++) {
        const r = estimateSection(section, a, b, choice);
        for (const n of [r.low, r.score, r.high]) assert.ok(n >= 200 && n <= 800 && n % 10 === 0);
        assert.ok(r.low <= r.score && r.score <= r.high);
        if (a < max) assert.ok(estimateSection(section, a + 1, b, choice).score >= r.score);
        if (b < max) assert.ok(estimateSection(section, a, b + 1, choice).score >= r.score);
        assert.equal(toCorrect(max - a, max, 'incorrect'), toCorrect(a, max, 'correct'));
      }
      assert.equal(estimateSection(section, 0, 0, choice).score, 200);
      assert.equal(estimateSection(section, max, max, choice).score, 800);
    }
  }
});
test('normalization rejects invalid and out-of-range inputs', () => {
  assert.equal(normalize(NaN, 22), 0); assert.equal(normalize(Infinity, 22), 0);
  assert.equal(normalize(-10, 22), 0); assert.equal(normalize(100, 22), 22);
});
test('College Board examples fit scenario ranges for one possible split', () => {
  // Source: https://blog.collegeboard.org/why-is-my-sat-score-lower-than-i-expected
  // Module splits are not published; this comparison is illustrative, not validation.
  for (const [m1, m2, official] of [[15, 15, 590], [16, 16, 530]]) {
    const r = estimateSection('math', m1, m2);
    assert.ok(r.low <= official && official <= r.high);
  }
});
