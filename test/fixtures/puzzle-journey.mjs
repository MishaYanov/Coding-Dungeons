import assert from 'node:assert/strict';
import catalog from '../../data/puzzles/typescript.mjs';

export async function puzzleJourney(get, post) {
  const {puzzles} = await get('/api/puzzles');
  const [first, second] = puzzles;
  assert.equal(first.status, 'new');
  assert.equal(first.clear, null);
  assert.equal(first.lines, undefined);
  const path = '/api/puzzles/' + first.id;
  const ticket = (puzzle, extra) => ({submissionId: crypto.randomUUID(), version: puzzle.version, revision: puzzle.revision, ...extra});
  const start = async id => {
    const url = '/api/puzzles/' + id;
    const {puzzle} = await get(url);
    return post(url + '/start', ticket(puzzle, {format: 'assemble', stakes: 'practice'}));
  };
  const solve = view => {
    const source = catalog.find(item => item.id === view.id).lines.filter(line => typeof line !== 'string');
    return view.run.lines.filter(line => typeof line !== 'string').map(({slot, options}) =>
      options.find(option => option.text === source[slot].correct.trim()).id);
  };
  const {puzzle} = await start(first.id);
  assert.equal(puzzle.walkthrough, null);
  const picks = solve(puzzle);
  const answer = ticket(puzzle, {picks});
  const [one, two] = await Promise.all([post(path + '/submit', answer), post(path + '/submit', answer)]);
  assert.deepEqual(one, two);
  assert.equal(one.merchant.balance, 1);
  assert.equal(one.puzzle.clear.reward, 1);
  assert.ok(one.puzzle.walkthrough.lines.length);
  const {puzzle: next} = await start(second.id);
  const wrong = solve(next);
  wrong[0] = next.run.lines.find(line => line.slot === 0).options.find(option => option.id !== wrong[0]).id;
  const nextPath = '/api/puzzles/' + next.id;
  const failed = await post(nextPath + '/submit', ticket(next, {picks: wrong}));
  assert.equal(failed.puzzle.run.last.wrong, null);
  const hint = ticket(failed.puzzle, {attempt: 1});
  const results = await Promise.allSettled([
    post(nextPath + '/hint', hint),
    post('/api/merchant/purchase', {itemId: 'gemkeeper', submissionId: crypto.randomUUID()}),
  ]);
  assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
  const rejected = results.find(result => result.status === 'rejected');
  assert.match(rejected.reason.message, /need one diamond|not have enough diamonds/i);
  const merchant = await get('/api/merchant');
  assert.equal(merchant.balance, 0);
  assert.equal(merchant.earned, 1);
  const restored = await get(nextPath);
  if (results[0].status === 'fulfilled') {
    assert.deepEqual(restored.puzzle.run.last.wrong, [0]);
    assert.deepEqual(await post(nextPath + '/hint', hint), restored);
  } else {
    assert.ok(merchant.items.find(item => item.id === 'gemkeeper').owned);
    assert.equal(restored.puzzle.run.last.wrong, null);
  }
  return {path, nextPath};
}
