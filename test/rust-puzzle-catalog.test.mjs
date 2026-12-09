import assert from 'node:assert/strict';
import test from 'node:test';
import puzzles from '../data/puzzles/rust.mjs';
import {puzzle} from '../work/scripts/rust-puzzles/author.mjs';

test('the Rust author format preserves surrounding syntax and rejects incomplete decision rows', () => {
  const parse = row => puzzle('sample|Sample|Vectors', '', '', '', [], 'fn solve() {\n' + row + '\n}');
  const card = parse('    let n = @one~two~three~four@; // Count exactly one.');
  assert.deepEqual(card.lines[1], {
    before:'    let n = ', after:';', correct:'one', why:'Count exactly one.',
    alternatives:['two','three','four'],
  });
  for (const row of ['@a~b~c@ // Missing one.', '@a~~c~d@ // Empty option.', '@a~b~c~d@', '@a~b~c~d']) {
    assert.throws(() => parse(row), /malformed slot/);
  }
});

test('Rust puzzle explanations include concrete, distinct choices and reproducible counterexamples', () => {
  assert.equal(puzzles.length, 100);
  for (const puzzle of puzzles) {
    assert.ok(puzzle.examples.length >= 2, puzzle.id);
    for (const line of puzzle.lines.filter(line => typeof line !== 'string')) {
      assert.equal(new Set([line.correct, ...line.wrong.map(choice => choice.text)]).size, 4, puzzle.id);
      for (const {why} of line.wrong) {
        const evidence = why.match(/^For (solve|ingest|prepare|score)\(.+\), this choice yields (.+)\. The required result is (.+)\.$/);
        assert.ok(evidence, puzzle.id);
        assert.notEqual(evidence[2], evidence[3], puzzle.id);
      }
    }
    for (const key of ['probes','helperChecks','driver','groups']) {
      assert.equal(Object.hasOwn(puzzle, key), false, puzzle.id + ' must keep authoring fixtures out of the game');
    }
  }
});
