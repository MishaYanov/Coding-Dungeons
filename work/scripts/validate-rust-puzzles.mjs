// Run only against trusted repository content. This authoring check compiles
// and executes Rust on the host. The game ships the resulting JSON and never
// passes player input here. Use --write to regenerate after editing a puzzle.
// For a faster draft check use --tier=hard --preview --singles-only.
import {execFile} from 'node:child_process';
import {mkdtemp, readFile, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {isDeepStrictEqual, promisify} from 'node:util';
import assert from 'node:assert/strict';

const exec = promisify(execFile);
const tiers = ['easy','medium','hard','expert','legendary'];
const output = new URL('../../data/puzzles/rust-witnesses.json', import.meta.url);
const project = fileURLToPath(new URL('../../', import.meta.url));
const selected = process.argv.find(arg => arg.startsWith('--tier='))?.slice(7);
const write = process.argv.includes('--write');
const preview = process.argv.includes('--preview');
const singlesOnly = process.argv.includes('--singles-only');
if (write) assert.ok(!selected && !preview && !singlesOnly, 'Generate the complete catalog together.');
const puzzles = [];
for (const difficulty of selected ? [selected] : tiers) {
  assert.ok(tiers.includes(difficulty));
  const {default:items} = await import('./rust-puzzles/' + difficulty + '.mjs');
  if (!preview) assert.equal(items.length, 20, difficulty);
  puzzles.push(...items.map(item => ({...item, difficulty})));
}

const slots = puzzle => puzzle.lines.filter(line => typeof line !== 'string');
const inputs = puzzle => [...new Set([...puzzle.cases.map(([input]) => input), ...puzzle.probes])];
function checks(puzzle) {
  return [
    ...inputs(puzzle).map(input => ['solve', input, puzzle.cases.find(([arg]) => arg === input)?.[1]]),
    ...(puzzle.helperChecks ?? []),
  ];
}
const fill = (line, value) => line.before + value + line.after;
function source(puzzle, replacements = new Map(), order) {
  let position = 0;
  const rows = slots(puzzle);
  return puzzle.lines.map(line => {
    if (typeof line === 'string') return line;
    const slot = rows[order?.[position] ?? position];
    return fill(slot, replacements.get(position++) ?? slot.correct);
  }).join('\n');
}

function variants(puzzle) {
  const programs = [source(puzzle), ...puzzle.orders.map(order => source(puzzle, new Map(), order))];
  slots(puzzle).forEach((line, index) => {
    for (const alt of line.alternatives) programs.push(source(puzzle, new Map([[index, alt]])));
  });
  return programs;
}

// Each advanced helper is a separately testable contract. A change to another
// helper cannot mask a violated contract, so only pair choices within a helper.
function combinations(puzzle) {
  if (singlesOnly) return [];
  const rows = slots(puzzle);
  const groups = puzzle.groups ?? [rows.map((_,i) => i)];
  const out = [];
  function visit(rest, edits, max) {
    if (edits.length >= 2) out.push(edits);
    if (edits.length === max) return;
    for (const [i,slot] of rest.entries()) {
      for (const alt of rows[slot].alternatives) visit(rest.slice(i+1), [...edits, [slot,alt]], max);
    }
  }
  for (const group of groups) visit(group, [], group.length === 3 ? 3 : 2);
  return out;
}

// Compile the *actual* displayed rows in separate modules. The case driver lives
// inside each module so ordinary private types and lifetime parameters work.
function driver(puzzle, index) {
  const cases = checks(puzzle).map(([name,input]) => `format!("{:?}", ${name}(${input}))`);
  const singles = variants(puzzle);
  const programs = [...singles, ...combinations(puzzle).map(edits => source(puzzle,new Map(edits)))];
  const body = puzzle.driver ?? `vec![${cases.join(',\n')}]`;
  return `mod p${index} {
    macro_rules! cases { () => {
      pub fn run() -> Vec<String> { ${body} }
    } }
    ${programs.map((code, i) => `mod v${i} {\n${code}\ncases!();\n}`).join('\n')}
    pub fn run() {
      let reference = v0::run();
      let programs = [${programs.map((_,i) => 'v'+i+'::run as fn() -> Vec<String>').join(',')}];
      for (index, check) in programs.into_iter().enumerate() {
        if index < ${singles.length} {
          println!("{}", check().join("\\t"));
        } else {
          // A combined mutation may violate an index or arithmetic precondition.
          // A panic disproves equivalence only for these extra combinations.
          let same = std::panic::catch_unwind(check).is_ok_and(|actual| actual == reference);
          println!("{}", same);
        }
      }
    }
  }`;
}

function review(puzzle, results) {
  const [reference, ...others] = results;
  const args = checks(puzzle);
  assert.equal(reference.length, args.length, puzzle.id);
  for (const [index, [name, input, expected]] of args.entries()) {
    if (expected !== undefined && reference[index] !== String(expected)) {
      problems.push(`${puzzle.id}: ${name}(${input}) expected ${expected}, returned ${reference[index]}`);
    }
  }
  for (const order of puzzle.orders) assert.deepEqual(others.shift(), reference, puzzle.id + ' order ' + order);
  const lines = puzzle.lines.map(line => {
    if (typeof line === 'string') return line;
    const wrong = [];
    for (const alt of line.alternatives) {
      const mutant = others.shift();
      assert.equal(mutant.length, args.length);
      const witness = mutant.findIndex((actual, index) => actual !== reference[index]);
      if (witness < 0) {
        problems.push(`${puzzle.id}: ${alt} survived in place of ${line.correct}`);
        continue;
      }
      const [name, input] = args[witness];
      const why = `For ${name}(${input}), this choice yields ${mutant[witness]}. The required result is ${reference[witness]}.`;
      wrong.push({text:fill(line, alt), why});
    }
    return {correct:fill(line, line.correct), why:line.why, wrong};
  });
  const {id, title, difficulty, topics, problem, approach, complexity, orders} = puzzle;
  for (const edits of combinations(puzzle)) {
    const [same] = others.shift();
    if (same === 'true') problems.push(id + ' surviving combination ' + JSON.stringify(edits));
    else assert.equal(same, 'false');
  }
  assert.equal(others.length, 0);
  const examples = puzzle.cases.map(([input, result]) => `solve(${input}) → ${result}`);
  return {id, revision:1, title, difficulty, topics, problem, examples, approach, complexity, lines, orders};
}

const problems = [];
const catalog = [];
const scratch = await mkdtemp(join(tmpdir(), 'dungeons-rust-puzzles-'));
try {
  const batchSize = singlesOnly ? 4 : 2;
  for (let start = 0; start < puzzles.length; start += batchSize) {
    const batch = puzzles.slice(start, start + batchSize);
    if (batch[0].difficulty !== puzzles[start-1]?.difficulty) {
      console.log(`Compiling and checking ${batch[0].difficulty} Rust puzzles…`);
    }
    const main = `fn main() { ${batch.map((_,i) => 'p'+i+'::run();').join('\n')} }`;
    const code = batch.map(driver).join('\n') + '\n' + main;
    await writeFile(join(scratch, 'puzzles.rs'), code);
    const executable = join(scratch, process.platform === 'win32' ? 'puzzles.exe' : 'puzzles');
    const options = {cwd:scratch, windowsHide:true, maxBuffer:16 * 1024 * 1024, timeout:120_000};
    try {
      await exec(process.env.FERRUM_TEST_RUSTC || 'rustc', ['--edition=2024','--color=never','-Awarnings',
        '-Cdebuginfo=0','-Coverflow-checks=yes','-o',executable,join(scratch,'puzzles.rs')], {...options,cwd:project});
      const {stdout} = await exec(executable, [], options);
      const rows = stdout.trimEnd().split(/\r?\n/).map(row => row.split('\t'));
      for (const puzzle of batch) catalog.push(review(puzzle, rows.splice(0, variants(puzzle).length+combinations(puzzle).length)));
      assert.equal(rows.length, 0, 'Unexpected extra output');
    } catch (error) {
      console.error(batch.map(puzzle => puzzle.id).join(', '));
      if (preview) {
        problems.push((error.stderr || error.message).slice(0,1400));
        continue;
      }
      throw new Error(error.stderr || error.message);
    }
  }
} finally {
  await rm(scratch, {recursive:true, force:true});
}
if (problems.length) throw new Error(problems.join('\n'));
if (write) {
  await writeFile(output, JSON.stringify(catalog, null, 2) + '\n');
} else if (!preview) {
  const shipped = JSON.parse(await readFile(output, 'utf8'));
  const expected = selected ? shipped.filter(p => p.difficulty === selected) : shipped;
  assert.equal(catalog.length, expected.length);
  for (const [i,p] of catalog.entries()) {
    assert.ok(isDeepStrictEqual(p, expected[i]), p.id + ' is stale. Regenerate with --write.');
  }
}
const count = catalog.reduce((n, puzzle) => n + slots(puzzle).length, 0);
const combined = puzzles.reduce((n,p) => n + combinations(p).length, 0);
const arrangements = puzzles.reduce((n,p) => n + p.orders.length, 0);
console.log(`Verified ${catalog.length} Rust solutions, ${arrangements} additional orders, ${count * 3} individually compiled alternatives and ${combined} combined mutations.`);
