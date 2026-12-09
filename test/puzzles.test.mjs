import assert from 'node:assert/strict';
import test from 'node:test';
import {applyPuzzle, puzzleView, validPuzzleState, puzzleFunds} from '../lib/puzzles.mjs';

const slot = correct => ({correct, why: 'Private explanation', wrong: [1, 2, 3].map(i => ({text: correct + i, why: 'Private trap'}))});
const puzzle = {
  id: 'combine', title: 'Combine', difficulty: 'easy', topics: ['math'], revision: 1,
  problem: 'Combine the values.', examples: ['2 + 1 = 3'], approach: 'Private approach', complexity: 'Constant',
  lines: ['{', slot('  first'), slot('  second'), slot('  combine'), '}'], orders: [[1, 0, 2]]
};

function game() {
  let saved;
  const read = () => puzzleView(puzzle, saved);
  const request = fields => ({submissionId: crypto.randomUUID(), revision: 1, version: read().version, ...fields});
  function send(action, body, balance = 1) {
    saved = applyPuzzle(puzzle, saved, action, body, balance);
    assert.ok(validPuzzleState(puzzle, saved), 'every reachable save must round-trip');
    return read();
  }
  return {read, request, send, act: (action, fields, balance) => send(action, request(fields), balance), state: () => structuredClone(saved)};
}

function picksFor(view) {
  return view.run.lines.filter(line => typeof line !== 'string').map(({slot, options}) =>
    options.find(item => item.text === puzzle.lines[slot + 1].correct.trim()).id);
}

test('choices hide keys, charge only on complete submit, and sell one review of the failed snapshot', () => {
  const g = game();
  assert.equal(g.read().run, null);
  assert.equal(g.read().walkthrough, null);
  const view = g.act('start', {format: 'assemble', stakes: 'risk'});
  assert.doesNotMatch(JSON.stringify(view), /Private|"correct"|"why"/);
  const picks = picksFor(view);
  const wrong = picks.map((id, i) => i === 2 ? id : view.run.lines[i + 1].options.find(option => option.id !== id).id);
  assert.throws(() => g.act('submit', {picks: [null, ...wrong.slice(1)]}));
  assert.throws(() => g.act('hint', {attempt: 1}));
  assert.equal(g.act('draft', {picks: wrong}).run.hearts, 3);
  const body = g.request({picks: wrong});
  const fail = g.send('submit', body);
  assert.equal(fail.run.hearts, 2);
  assert.equal(fail.run.last.wrong, null);
  assert.deepEqual(g.send('submit', body), fail);
  assert.throws(() => g.send('submit', {...body, picks}));
  g.act('draft', {picks});
  assert.throws(() => g.act('hint', {attempt: 1}, 0));
  const buy = g.request({attempt: 1});
  const hint = g.send('hint', buy);
  assert.deepEqual(hint.run.last.wrong, [0, 1]);
  assert.deepEqual(hint.run.last.picks, wrong);
  assert.deepEqual(hint.run.picks, picks);
  assert.deepEqual(g.send('hint', buy, 0), hint);
  assert.throws(() => g.act('hint', {attempt: 1}));
  assert.throws(() => g.send('submit', body));
  const win = g.act('submit', {picks});
  assert.deepEqual(win.clear, {format: 'assemble', stakes: 'risk', reward: 2, hinted: true});
  assert.equal(win.walkthrough.approach, puzzle.approach);
  assert.deepEqual(puzzleFunds([g.state()]), {earned: 2, hints: 1});
  assert.throws(() => g.act('start', {format: 'order', stakes: 'risk'}));
  const replay = g.act('start', {format: 'order', stakes: 'practice'});
  const ordered = ['second', 'first', 'combine'].map(text => replay.run.pool.find(item => item.text === text).id);
  assert.deepEqual(g.act('submit', {picks: ordered}).clear, win.clear);
});

test('ordering supports independent lines, nearest hints, defeat review, reshuffle and downgrade', () => {
  const g = game();
  const run = g.act('start', {format: 'order', stakes: 'risk'}).run;
  const picks = ['second', 'combine', 'first'].map(text => run.pool.find(item => item.text === text).id);
  assert.throws(() => g.act('submit', {picks: [picks[0], picks[0], picks[1]]}));
  assert.throws(() => g.act('restart', {stakes: 'risk'}));
  assert.throws(() => g.act('start', {format: 'assemble', stakes: 'risk'}));
  for (let i = 1; i <= 3; i++) {
    const failure = g.act('submit', {picks});
    assert.equal(failure.run.hearts, 3 - i);
    assert.equal(failure.run.last.wrong, null);
  }
  assert.equal(g.read().run.phase, 'defeated');
  assert.throws(() => g.act('submit', {picks}));
  assert.throws(() => g.act('hint', {attempt: 2}));
  assert.deepEqual(g.act('hint', {attempt: 3}).run.last.wrong, [1, 2]);
  const fresh = g.act('restart', {stakes: 'practice'}).run;
  assert.notDeepEqual(fresh.pool, run.pool);
  assert.deepEqual(fresh.picks, [null, null, null]);
  assert.equal(fresh.last, null);
  assert.equal(fresh.hearts, null);
  assert.throws(() => g.act('start', {format: 'order', stakes: 'risk'}));
  const solved = ['second', 'first', 'combine'].map(text => fresh.pool.find(item => item.text === text).id);
  assert.equal(g.act('submit', {picks: solved}).clear.reward, 1);
});

test('reject invalid state, malformed actions, stale revisions and stale drafts', () => {
  const g = game();
  const request = g.request({format: 'order', stakes: 'practice'});
  for (const extra of [{revision: 2}, {format: 'other'}, {stakes: 'free'}, {reward: 2}, {submissionId: ''}]) {
    assert.throws(() => g.send('start', {...request, ...extra}));
  }
  g.send('start', request);
  const before = g.state();
  g.act('draft', {picks: [null, null, null]});
  assert.throws(() => g.send('draft', {...g.request({picks: [null, null, null]}), version: before.version}));
  for (const change of [{revision: 2}, {hints: -1}, {clear: {reward: 999}}, {extra: 1},
  {run: {...before.run, hearts: 10}}, {run: {...before.run, picks: ['fake', null, null]}}]) {
    assert.equal(validPuzzleState(puzzle, {...before, ...change}), false);
  }
});

test('Risk restarts use a fresh unsolved layout even when randomness repeats', t => {
  t.mock.method(Math, 'random', () => 0.999);
  const g = game();
  const first = g.act('start', {format: 'order', stakes: 'risk'}).run;
  const picks = first.pool.map(option => option.id);
  for (let i = 0; i < 3; i++) g.act('submit', {picks});
  const fresh = g.act('restart', {stakes: 'risk'}).run;
  assert.notDeepEqual(fresh.pool, first.pool);
  assert.equal(fresh.hearts, 3);
  assert.equal(g.act('submit', {picks}).run.hearts, 2);
  const correct = ['first', 'second', 'combine'].map(text => fresh.pool.find(item => item.text === text).id);
  assert.equal(g.act('submit', {picks: correct}).clear.reward, 2);
});

test('backups reject impossible Risk histories, fabricated clears and invalid receipts', () => {
  const g = game();
  const run = g.act('start', {format: 'order', stakes: 'risk'}).run;
  g.act('submit', {picks: run.pool.map(option => option.id)});
  const state = g.state();
  for (const bad of [
    {...state, run: {...state.run, hearts: 3}},
    {...state, run: {...state.run, layout: [0, 1, 2]}},
    {
      ...state, run: {...state.run, stakes: 'practice', hearts: null},
      version: 3, clear: {format: 'order', stakes: 'risk', reward: 2, hinted: false}
    },
    {...state, receipt: {...state.receipt, fingerprint: 'invalid'}},
  ]) assert.equal(validPuzzleState(puzzle, bad), false);
});

test('a replay keeps private first-clear evidence that can be graded again during restore', () => {
  const g = game();
  const start = g.act('start', {format: 'assemble', stakes: 'risk'});
  const win = g.act('submit', {picks: picksFor(start)});
  assert.equal(win.clear.proof, undefined);
  const replay = g.act('start', {format: 'order', stakes: 'practice'});
  assert.deepEqual(replay.clear, win.clear);
  const forged = g.state();
  forged.clear = win.clear;
  assert.equal(validPuzzleState(puzzle, forged), false, 'a reward claim alone cannot prove a clear');
  const corrupted = g.state();
  corrupted.clear.proof.picks[0] = start.run.lines[1].options.find(
    option => option.id !== corrupted.clear.proof.picks[0]).id;
  assert.equal(validPuzzleState(puzzle, corrupted), false);
});
