import assert from 'node:assert/strict';
import {stripTypeScriptTypes} from 'node:module';
import test from 'node:test';
import puzzles from '../data/puzzles/typescript.mjs';

// Only the checked-in reference is executed. Example arguments are parsed as JSON.
function reference(card) {
  const source = card.lines.map(line => typeof line === 'string' ? line : line.correct).join('\n');
  return Function('"use strict";\n' + stripTypeScriptTypes(source) + '\nreturn solve;')();
}

test('each published TypeScript example shows the actual reference result and awaits asynchronous work', async () => {
  for (const card of puzzles) {
    const solve = reference(card);
    for (const example of card.examples) {
      const match = /^(await )?solve\((.*)\) → (.*)$/.exec(example);
      assert.ok(match, card.id);
      const actual = solve(JSON.parse(match[2]));
      assert.equal(Boolean(match[1]), actual instanceof Promise, card.id);
      assert.deepEqual(await actual, JSON.parse(match[3]), card.id);
    }
  }
});

function* sequences(alphabet, remaining) {
  yield [];
  if (remaining === 0) return;
  for (const tail of sequences(alphabet, remaining - 1)) {
    for (const value of alphabet) yield [value, ...tail];
  }
}

test('the monument reference agrees with exhaustive subsequence search including endpoint ties', () => {
  const solve = reference(puzzles.find(card => card.id === 'ts-monument-chain'));
  for (const heights of sequences([-1,0,1], 5)) {
    // Ascending masks visit earlier final indexes first, then earlier predecessors.
    let best = [];
    for (let mask = 1; mask < 2 ** heights.length; mask++) {
      const path = [...heights.keys()].filter(i => mask & (1 << i));
      if (path.length > best.length && path.every((id, i) => !i || heights[path[i - 1]] < heights[id])) best = path;
    }
    assert.deepEqual(solve(heights), best, JSON.stringify(heights));
  }
});

test('the occupancy reference agrees with counting every occupied tick across gaps, ties and overlaps', () => {
  const solve = reference(puzzles.find(card => card.id === 'ts-overlap-clock'));
  for (const visits of sequences([[-1,0],[-1,2],[0,1],[1,3],[2,3]], 4)) {
    const occupancy = [-1,0,1,2].map(t => visits.filter(([a,b]) => a <= t && t < b).length);
    const peak = Math.max(...occupancy);
    const expected = peak ? [peak, occupancy.filter(n => n === peak).length, occupancy.indexOf(peak) - 1] : [0,0,null];
    assert.deepEqual(solve(visits), expected, JSON.stringify(visits));
  }
});

test('the TypeScript puzzle library covers every tier and includes checked counterexamples', () => {
  for (const difficulty of ['easy', 'medium', 'hard', 'expert', 'legendary']) {
    assert.equal(puzzles.filter(puzzle => puzzle.difficulty === difficulty).length, 20);
  }
  assert.ok(puzzles.some(puzzle => puzzle.orders?.length), 'independent steps allow alternative orders');
  for (const puzzle of puzzles) {
    const slots = puzzle.lines.filter(line => typeof line !== 'string');
    for (const line of slots) {
      for (const choice of line.wrong) assert.match(choice.why, /Expected |TypeScript rejects /, puzzle.id);
    }
  }
});
