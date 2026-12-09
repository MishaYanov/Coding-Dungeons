import assert from 'node:assert/strict';
import test from 'node:test';
import {acceptedOrders, applyPuzzle, puzzleView, validPuzzleState} from '../lib/puzzles.mjs';
import {puzzleCatalog, puzzleRoute} from '../lib/puzzle-catalog.mjs';
import typescript from '../data/puzzles/typescript.mjs';
import rust from '../data/puzzles/rust.mjs';

const sizes = {easy: [3, 5], medium: [5, 8], hard: [7, 12], expert: [10, 16], legendary: [12, 20]};
const normalize = text => text.trim().replace(/\s+/g, ' ');
const selectable = lines => lines.filter(line => typeof line !== 'string');
const distinct = (list, context) => assert.equal(new Set(list).size, list.length, context);
const text = value => typeof value === 'string' && value.trim().length > 0;

function checkCard(card) {
  const {id, revision, title, topics, problem, examples, approach, complexity, lines} = card;
  assert.match(id, /^[a-z0-9-]{1,64}$/);
  assert.equal(revision, 1, id);
  assert.ok(topics.length && examples.length >= 2, id);
  assert.ok([title, problem, approach, complexity, ...topics, ...examples].every(text), id);
  const slots = selectable(lines);
  const [min, max] = sizes[card.difficulty];
  assert.ok(slots.length >= min && slots.length <= max, id + ' selectable line count');
  distinct(slots.map(line => normalize(line.correct)), id + ' ambiguous reconstruction cards');
  for (const line of lines) {
    if (typeof line === 'string') {
      assert.doesNotMatch(line, /[\r\n]/);
      continue;
    }
    assert.equal(line.wrong.length, 3, id);
    const choices = [line.correct, ...line.wrong.map(option => option.text)];
    assert.ok(choices.every(choice => text(choice) && !/[\r\n]/.test(choice)), id);
    distinct(choices.map(normalize), id + ' duplicate choice');
    assert.ok([line.why, ...line.wrong.map(option => option.why)].every(text), id);
  }
  const orders = acceptedOrders(card);
  distinct(orders.map(order => order.join(',')), id + ' duplicate accepted order');
  const permutations = slots.reduce((total, _, i) => total * (i + 1), 1);
  assert.ok(orders.length <= permutations - 2, id + ' needs two unsolved starting layouts');
  for (const order of orders) {
    assert.deepEqual([...order].sort((a, b) => a - b), orders[0], id);
  }
}

function play(card, format, order) {
  const act = (state, action, fields) => applyPuzzle(card, state, action, {
    submissionId: crypto.randomUUID(), version: state?.version ?? 0, revision: card.revision, ...fields,
  }, 0);
  const initial = act(null, 'start', {format, stakes: 'practice'});
  const {run, walkthrough} = puzzleView(card, initial);
  assert.equal(walkthrough, null);
  const slots = selectable(card.lines);
  const picks = format === 'assemble'
    ? selectable(run.lines).map(({slot, options}) => {
      assert.equal(options.length, 4);
      return options.find(option => option.text === slots[slot].correct.trim()).id;
    })
    : order.map(i => run.pool.find(option => option.text === slots[i].correct.trim()).id);
  const won = act(initial, 'submit', {picks});
  assert.ok(validPuzzleState(card, won), card.id);
  assert.equal(won.run.phase, 'solved', card.id);
  assert.deepEqual(puzzleView(card, won).walkthrough.lines, card.lines);
  if (format === 'assemble') {
    // Every single substitution must fail silently, even at the last slot.
    for (const {slot, options} of selectable(run.lines)) {
      for (const {id} of options) {
        if (id === picks[slot]) continue;
        const failed = act(initial, 'submit', {picks: picks.with(slot, id)});
        const view = puzzleView(card, failed);
        assert.equal(view.clear, null);
        assert.equal(view.walkthrough, null);
        assert.equal(view.run.last.wrong, null);
      }
    }
  }
}

for (const [world, cards] of Object.entries({typescript, rust})) {
  test(world + ' has 20 distinct, playable puzzles per difficulty', async () => {
    distinct(cards.map(card => card.id), 'duplicate IDs');
    distinct(cards.map(card => normalize(card.title).toLowerCase()), 'duplicate titles');
    distinct(cards.map(card => normalize(card.lines.map(line => line.correct ?? line).join('\n'))), 'duplicate solutions');
    for (const card of cards) checkCard(card);
    const catalog = await puzzleCatalog(world);
    const expected = Object.keys(sizes).flatMap(tier => Array(20).fill(tier));
    assert.deepEqual(Array.from(catalog.values(), card => card.difficulty), expected);
  });

  test(world + ' accepts every authored arrangement and hides every incorrect substitution', () => {
    for (const card of cards) {
      play(card, 'assemble');
      for (const order of acceptedOrders(card)) play(card, 'order', order);
    }
  });
}

test('puzzle catalogs and actions are scoped to the two supported worlds', async () => {
  for (const world of ['javascript', 'csharp', 'go']) {
    await assert.rejects(puzzleRoute(world, '/api/puzzles', 'GET'), {status: 404});
    await assert.rejects(puzzleRoute(world, '/api/puzzles/' + rust[0].id + '/start', 'POST'), {status: 404});
  }
  await assert.rejects(puzzleRoute('rust', '/api/puzzles/' + typescript[0].id, 'GET'), {status: 404});
  await assert.rejects(puzzleRoute('typescript', '/api/puzzles/' + rust[0].id, 'GET'), {status: 404});
});
