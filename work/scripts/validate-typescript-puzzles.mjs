// Only executes checked-in authoring fixtures. Player selections never reach this tool.
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {stripTypeScriptTypes} from 'node:module';
import {isDeepStrictEqual} from 'node:util';
import ts from 'typescript';

const output = new URL('../../data/puzzles/typescript.mjs', import.meta.url);
const tiers = ['easy', 'medium', 'hard', 'expert', 'legendary'];
const problems = [];
for (const difficulty of tiers) {
  const {default:items} = await import('./typescript-puzzles/' + difficulty + '.mjs');
  for (const item of items) {
    item.card.difficulty = difficulty;
    problems.push(item);
  }
}

function source(card, choices = [], order = []) {
  const slots = card.lines.filter(line => typeof line !== 'string');
  let index = 0;
  return card.lines.map(line => {
    if (typeof line === 'string') return line;
    const slot = slots[order[index] ?? index];
    const choice = choices[index++] ?? 0;
    return choice ? slot.wrong[choice - 1].text : slot.correct;
  }).join('\n');
}

function checkTypes(variants) {
  const options = {target:ts.ScriptTarget.ES2022, module:ts.ModuleKind.ESNext, strict:true,
    noEmit:true, types:[], skipLibCheck:true, lib:['lib.es2022.d.ts'], noUncheckedIndexedAccess:false};
  const host = ts.createCompilerHost(options);
  const load = host.getSourceFile.bind(host);
  const fixtures = new Map(variants.map((variant, i) => ['variant' + i + '.ts', variant.code + '\nexport {};']));
  host.getSourceFile = (file, language, ...rest) => fixtures.has(file)
    ? ts.createSourceFile(file, fixtures.get(file), language)
    : load(file, language, ...rest);
  const program = ts.createProgram([...fixtures.keys()], options, host);
  const setup = [...program.getOptionsDiagnostics(), ...program.getGlobalDiagnostics(), ...program.getSyntacticDiagnostics()];
  if (setup.length) throw new Error(ts.flattenDiagnosticMessageText(setup[0].messageText, '\n'));
  for (const [index, variant] of variants.entries()) {
    const diagnostics = program.getSemanticDiagnostics(program.getSourceFile('variant' + index + '.ts'));
    if (variant.expectedDiagnostic) {
      const diagnostic = diagnostics.find(error => error.code === variant.expectedDiagnostic);
      assert.ok(diagnostic, variant.label + ' expected TS' + variant.expectedDiagnostic);
      variant.wrong.why = 'TypeScript rejects this line with TS' + diagnostic.code + '. ' +
        ts.flattenDiagnosticMessageText(diagnostic.messageText, ' ');
    } else if (diagnostics.length) {
      const error = diagnostics[0];
      throw new Error(variant.label + ' TS' + error.code + ' ' + ts.flattenDiagnosticMessageText(error.messageText, ' '));
    }
  }
}

// JSON alone renders NaN, infinities, undefined array entries and holes as null.
function describe(value) {
  if (Array.isArray(value)) {
    return '[' + Array.from({length:value.length}, (_, i) =>
      Object.hasOwn(value, i) ? describe(value[i]) : '<empty>').join(',') + ']';
  }
  if (value !== null && typeof value === 'object') {
    return '{' + Object.entries(value).map(([key, entry]) =>
      JSON.stringify(key) + ':' + describe(entry)).join(',') + '}';
  }
  if (typeof value === 'undefined') return 'undefined';
  if (typeof value === 'number' && !Number.isFinite(value)) return String(value);
  if (Object.is(value, -0)) return '-0';
  return JSON.stringify(value);
}

async function mismatch(code, cases) {
  const executable = stripTypeScriptTypes(code);
  const solve = Function('"use strict";\n' + executable + '\nreturn solve;')();
  for (const [input, expected] of cases) {
    let actual;
    try {
      actual = await solve(structuredClone(input));
    } catch (error) {
      if (!(error instanceof RangeError || error instanceof TypeError)) throw error;
      return 'Expected ' + describe(expected) + ' for ' + describe(input) + '. This version throws ' + error.name + '.';
    }
    if (!isDeepStrictEqual(actual, expected)) {
      const want = describe(expected);
      const got = describe(actual);
      assert.notEqual(got, want, 'Counterexample hides a difference for ' + describe(input));
      return 'Expected ' + want + ' for ' + describe(input) + '. This version returns ' + got + '.';
    }
  }
  return null;
}

// Exhaust short programs and check all pairs of interacting edits in longer ones.
function* combinations(count, index = 0, choices = [], changed = 0) {
  if (index === count) {
    if (changed >= 2) yield choices;
    return;
  }
  const maximum = count > 5 && changed >= 2 ? 0 : 3;
  for (let pick = 0; pick <= maximum; pick++) {
    yield* combinations(count, index + 1, [...choices, pick], changed + Number(pick !== 0));
  }
}

let singles = 0;
let multiple = 0;
let orders = 0;
async function verify({card, cases, diagnostics}) {
  const slots = card.lines.filter(line => typeof line !== 'string');
  const variants = [{label:card.id, code:source(card)}];
  for (const order of card.orders ?? []) {
    variants.push({label:card.id + ' order ' + order.join(','), code:source(card, [], order)});
    orders++;
  }
  for (const [index, line] of slots.entries()) {
    for (const [choice, wrong] of line.wrong.entries()) {
      const choices = [];
      choices[index] = choice + 1;
      variants.push({label:card.id + ' slot ' + (index + 1) + ' ' + wrong.text.trim(), code:source(card, choices),
        wrong, expectedDiagnostic:diagnostics[index * 3 + choice]});
      singles++;
    }
  }
  checkTypes(variants);
  for (const variant of variants) {
    if (variant.expectedDiagnostic) continue;
    const witness = await mismatch(variant.code, cases);
    if (variant.wrong) {
      assert.ok(witness, variant.label + ' passed every fixture');
      variant.wrong.why = witness;
    } else {
      assert.equal(witness, null, variant.label + ' ' + witness);
    }
  }
  for (const choices of combinations(slots.length)) {
    if (choices.some((choice, index) => choice && diagnostics[index * 3 + choice - 1])) continue;
    const witness = await mismatch(source(card, choices), cases);
    assert.ok(witness, card.id + ' combined edits passed ' + choices.join(''));
    multiple++;
  }
}

let errors = 0;
for (const item of problems) {
  if (process.env.PUZZLE_FILTER && !item.card.id.includes(process.env.PUZZLE_FILTER)) continue;
  try {
    await verify(item);
  } catch (error) {
    console.error(item.card.id, error.message);
    errors++;
  }
}
if (errors) throw new Error(errors + ' TypeScript puzzle(s) failed validation.');
console.log('Validated ' + singles + ' single substitutions, ' + multiple + ' combined edits and ' + orders + ' additional orders.');
if (!process.env.PUZZLE_FILTER) {
  const cards = problems.map(({card}) => card);
  const bundle = '// Generated from work/scripts/typescript-puzzles by validate-typescript-puzzles.mjs --write.\n' +
    'export default ' + JSON.stringify(cards, null, 2) + ';\n';
  if (process.argv.includes('--write')) {
    await mkdir(new URL('.', output), {recursive:true});
    await writeFile(output, bundle);
  } else {
    assert.equal(cards.length, 100);
    if ((await readFile(output, 'utf8')).replaceAll('\r\n', '\n') !== bundle) {
      throw new Error('Rebuild the checked-in TypeScript puzzle catalog with --write.');
    }
  }
}
