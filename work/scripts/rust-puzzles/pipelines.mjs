import {puzzle} from './author.mjs';

export function stage(id, topic, problem, approach, complexity, body, oracle, orders = []) {
  return {id, topic, problem, approach, complexity, body, oracle, orders};
}

const probes = [
  [7,2,-3,7,4], [3,1,2,3,1,2], [8,7,0,4,0,1], [5,0,5,0,5,0,1,1,1,1,1,1,8,3,8,3],
  [0,3,1,-2,2,4,3,1,4,-3], [1,2,0,3,2,5,1,7], [0,-3,1,2,2,7,3,4],
  [-1,4,1,1,5,0,7,2], [1,1,2,2,7,2,3,3,9,4,4,4,2,2,8,3],
  [1,6], [3,3,1,1,2,2,7,7,-2,-2], [1,2,3,-4,-2,7,8,2,9],
  [], [0], [1], [-1], [2,2], [1,2,1], [-4,-1,-3], [0,1,2,3], [7,2,-3,7,4],
  [3,2,1,0,-1], [4,4,5,2,1,3], [9,-8,4,1,3], [1,1,1,1], [-2,1,-2,7,2],
  [2,1,0,5,8,1], [0,0,0], [1,0,2,0,3,-1,-1], [1,0,2,-1,3,-1], [1,-1],
  [-2,3,1,-4,0,5], [8,6,5,2,1,0,-1,-2], [1,1,2,2,3,3,3], [0,3,0,-2,1],
  [2,4,1,4,1,3,7,0], [1,-3,3,-3,-1,1,0], [-7], [1,1,1,0,0], [-1,1,2], [-5,-2,-4], [0,-1,0,2], [-2,-1,0,2], [0,0,0,1], [3,2,0,4,1,0,7], [1,1,0,2,2,0,1,0], [1,1,2,1,3,1,4,1], [-1,1,1], [20,-20,20,0], [2,1,2,3,2,1],
];
const debug = x => Array.isArray(x) ? '[' + x.join(', ') + ']' : String(x);
const literal = xs => '&' + debug(xs);

// A second use of a stage has a different upstream, downstream and scenario.
// Every helper has its own contract. Exercise each directly, including values
// the composed example cannot produce, to prevent downstream masking of errors.
export function pipeline(title, scenario, prepare, score, ingest) {
  const signatures = {
    ingest:'fn ingest(raw: &[i64]) -> Vec<i64>',
    prepare:'fn prepare(input: &[i64]) -> Vec<i64>',
    score:'fn score(values: &[i64]) -> i64',
  };
  const stages = ingest ? {ingest,prepare,score} : {prepare,score};
  const entries = Object.entries(stages);
  const solve = xs => score.oracle(prepare.oracle(ingest ? ingest.oracle(xs) : xs));
  const sample = probes.find(xs => solve(xs) !== solve([]));
  const contrast = probes.find(xs => xs.length && solve(xs) !== solve(sample));
  if (!sample || !contrast) throw new Error(title + ' needs contrasting examples');
  const examples = [sample,contrast,[]].map(xs => [literal(xs),debug(solve(xs))]);
  const trace = [];
  let value = sample;
  for (const [key,s] of entries) {
    const argument = literal(value);
    value = s.oracle(value);
    trace.push([key,argument,debug(value)]);
  }
  const walkthrough = trace.map(([key,arg,out]) => key + '(' + arg + ') gives ' + out + '.').join(' ');
  const id = Object.values(stages).map(s => s.id).join('-');
  const name = [id,title,...Object.values(stages).map(s=>s.topic)].join('|');
  const describe = field => entries.map(([key,s]) => key + ' — ' + s[field]).join(' ');
  const contract = scenario + ' Implement each helper independently for signed inputs of length up to 16 and magnitude up to 20. Helpers also receive the full output range of the preceding stage. ' + describe('problem');
  const complexity = 'For n elements entering each stage, ' + describe('complexity');
  const source = entries.map(([key,s]) => signatures[key] + ' {\n' + s.body + '\n}').join('\n\n')
    + '\n\nfn solve(xs: &[i64]) -> i64 {\n    ' + (ingest?'score(&prepare(&ingest(xs)))':'score(&prepare(xs))') + '\n}';
  const card = puzzle(name, contract, describe('approach') + ' ' + walkthrough, complexity, examples, source);
  let offset = 0;
  let orders = [[]];
  card.groups = [];
  for (const [,s] of entries) {
    const base = s.body.split('\n').filter(row => row.includes('@')).map((_,i)=>i);
    card.groups.push(base.map(i=>i+offset));
    orders = orders.flatMap(prefix=>[base,...s.orders].map(order=>prefix.concat(order.map(i=>offset+i))));
    offset += base.length;
  }
  card.orders = orders.slice(1);
  card.helperChecks = [...entries.flatMap(([name,s]) => probes.map(xs => [name,literal(xs),debug(s.oracle(xs))])), ...trace];
  card.driver = `{
    let inputs: &[&[i64]] = &[${probes.map(literal).join(',')}];
    let mut output = vec![${examples.map(([arg])=>`format!("{:?}", solve(${arg}))`).join(',')}];
    ${entries.map(([name])=>`for xs in inputs { output.push(format!("{:?}", ${name}(xs))); }`).join('\n')}
    ${trace.map(([name,arg])=>`output.push(format!("{:?}", ${name}(${arg})));`).join('\n')}
    output
  }`;
  return card;
}
