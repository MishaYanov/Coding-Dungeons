import assert from 'node:assert/strict';
import {puzzle} from './author.mjs';

// A system puzzle combines a previously learned computation with an independent
// delivery policy. Test cases identify the exact source row, even if two jobs
// produce the same payload result. Run every helper fixture through a successful
// dispatch path as well as exercising hand-worked schedules.
export function system(library, helperId, id, title, topics, policy, rationale, cost, code, probe, schedules, orders = []) {
  const core = library.find(item => item.card.id === 'ts-' + helperId);
  assert.ok(core, helperId);
  const {card} = core;
  const cases = schedules.map(([metadata, selected]) => {
    const rows = metadata.map((meta, i) => [meta,core.cases[i % core.cases.length][0]]);
    return [rows, selected.map(i => [i,core.cases[i % core.cases.length][1]])];
  });
  const {batch,selected} = Array.isArray(probe?.batch) ? probe : {batch:[probe],selected:[0]};
  for (const [input, expected] of core.cases) {
    cases.push([batch.map(meta=>[meta,input]), selected.map(i=>[i,expected])]);
  }
  const extra = puzzle(id, title, topics, policy +
    ' Each input row pairs its metadata with a payload. Return [original zero-based row index, computed value] for each selected row in the requested order. Implement evaluate for one payload first. ' + card.problem,
    rationale + ' For each accepted payload, apply this rule. ' + card.approach,
    'For n rows, routing takes ' + cost + ' Add the following cost per evaluated payload. ' + card.complexity,
    code, cases);
  extra.card.topics = [...new Set([...extra.card.topics, ...card.topics])];
  const rename = line => line.replace(/\bsolve\b/g,'evaluate');
  const helper = card.lines.map(line => typeof line === 'string' ? rename(line) : {
    correct:rename(line.correct), why:line.why,
    wrong:line.wrong.map(option=>({text:rename(option.text),why:''})),
  });
  const baseCount = core.diagnostics.length / 3;
  const count = extra.diagnostics.length / 3;
  const sequence = size => Array.from({length:size}, (_, i)=>i);
  const alternatives = [sequence(baseCount), ...(card.orders ?? [])].flatMap(left =>
    [sequence(count), ...orders].map(right => [...left, ...right.map(index=>baseCount+index)])).slice(1);
  if (alternatives.length) extra.card.orders = alternatives;
  extra.card.lines = [...helper, '',
    'type Payload = Parameters<typeof evaluate>[0];',
    'type Value = Awaited<ReturnType<typeof evaluate>>;',
    'type Output = [number, Value][];',
    ...extra.card.lines];
  extra.diagnostics.unshift(...core.diagnostics);
  return extra;
}
