import assert from 'node:assert/strict';

export function puzzle(id, title, topics, problem, approach, complexity, code, cases, orders = []) {
  const diagnostics = [];
  const lines = code.trim().split('\n').map(line => {
    if (!line.includes('«')) return line;
    const match = /^(.*?)«(.+?)»(.*?) ~ (.+)$/.exec(line);
    assert.ok(match, id + ' malformed slot ' + line);
    const [, prefix, choices, suffix, why] = match;
    const [correct, ...distractors] = choices.split('¦');
    assert.equal(distractors.length, 3, line);
    const wrong = distractors.map(option => {
      const diagnostic = /^@TS(\d+):/.exec(option);
      diagnostics.push(diagnostic ? Number(diagnostic[1]) : null);
      return {text:prefix + option.slice(diagnostic?.[0].length ?? 0) + suffix, why:''};
    });
    return {correct:prefix + correct + suffix, why, wrong};
  });
  assert.ok(cases.length >= 2, id);
  const examples = cases.slice(0, 2).map(([input, expected]) =>
    (code.includes('async function solve(') ? 'await ' : '') + 'solve(' + JSON.stringify(input) + ') → ' + JSON.stringify(expected));
  const card = {id:'ts-' + id, revision:1, title, topics:topics.split(', '), problem, examples,
    approach, complexity, lines, ...(orders.length ? {orders} : {})};
  return {card, cases, diagnostics};
}

// Expand independent adjacent pairs into every permitted ordering.
export function swaps(count, ...pairs) {
  const orders = [Array.from({length:count}, (_, index) => index)];
  for (const index of pairs) {
    for (const prior of orders.slice()) {
      const next = [...prior];
      [next[index], next[index + 1]] = [next[index + 1], next[index]];
      orders.push(next);
    }
  }
  return orders.slice(1);
}
