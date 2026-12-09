export const puzzleDifficulties = ['easy', 'medium', 'hard', 'expert', 'legendary'];
export const supportsPuzzles = world => world === 'typescript' || world === 'rust';
const formats = ['assemble', 'order'];
const stakes = ['practice', 'risk'];
const fields = {start: ['format', 'stakes'], restart: ['stakes'], draft: ['picks'], submit: ['picks'], hint: ['attempt']};
const keyPattern = /^[a-zA-Z0-9_-]{1,64}$/;
const count = n => Number.isSafeInteger(n) && n >= 0;
const same = (a, b) => a.length === b.length && a.every((value, i) => value === b[i]);
const slots = puzzle => puzzle.lines.filter(line => typeof line !== 'string');
const indexes = length => Array.from({length}, (_, i) => i);
const permutation = (values, length) => Array.isArray(values) && values.length === length
  && indexes(length).every(i => values.includes(i));

function exact(value, keys) {
  return !!value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
}

export function puzzleError(message, status = 409) {
  return Object.assign(new Error(message), {status, code: 'PUZZLE_ERROR'});
}

export function puzzleFunds(states) {
  let earned = 0;
  let hints = 0;
  for (const state of states) {
    earned += state.clear?.reward ?? 0;
    hints += state.hints;
  }
  return {earned, hints};
}

function shuffle(length) {
  const values = indexes(length);
  for (let i = length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [values[i], values[j]] = [values[j], values[i]];
  }
  return values;
}

export function acceptedOrders(puzzle) {
  return [indexes(slots(puzzle).length), ...(puzzle.orders ?? [])];
}

// Advance a permutation in lexicographic order, wrapping after the last one.
// This gives the shuffle a bounded fallback even if the random source repeats.
function nextOrder(order) {
  let pivot = order.length - 2;
  while (pivot >= 0 && order[pivot] > order[pivot + 1]) pivot--;
  if (pivot < 0) return order.reverse();
  let other = order.length - 1;
  while (order[other] < order[pivot]) other--;
  [order[pivot], order[other]] = [order[other], order[pivot]];
  return order.slice(0, pivot + 1).concat(order.slice(pivot + 1).reverse());
}

function shuffleOrder(puzzle, previous) {
  const orders = acceptedOrders(puzzle);
  const blocked = new Set(orders.map(order => order.join(',')));
  if (previous?.format === 'order') blocked.add(previous.layout.join(','));
  let order = shuffle(orders[0].length);
  for (let i = 0; i < 8 && blocked.has(order.join(',')); i++) order = shuffle(order.length);
  for (let i = 0; i <= blocked.size; i++) {
    if (!blocked.has(order.join(','))) return order;
    order = nextOrder(order);
  }
  throw puzzleError('This puzzle needs more distinct arrangements.');
}

function newRun(puzzle, format, stakes, previous) {
  const length = slots(puzzle).length;
  let layout;
  if (format === 'order') {
    layout = shuffleOrder(puzzle, previous);
  } else {
    layout = indexes(length).map(() => shuffle(4));
    if (previous?.format === format && layout.every((row, i) => same(row, previous.layout[i]))) {
      layout[0].reverse();
    }
  }
  return {
    format, stakes, hearts: stakes === 'risk' ? 3 : null, phase: 'playing',
    layout, picks: Array(length).fill(null), last: null
  };
}

// Public IDs refer only to positions in this run's shuffled options.
function optionId(slot, position) {
  return slot + '-' + position;
}

function validPicks(run, picks, complete) {
  if (!Array.isArray(picks) || picks.length !== run.layout.length) return false;
  const used = new Set();
  for (let i = 0; i < picks.length; i++) {
    const pick = picks[i];
    if (pick === null && !complete) continue;
    if (run.format === 'assemble') {
      if (!run.layout[i].some((_, position) => pick === optionId(i, position))) return false;
    } else {
      if (!run.layout.some((_, position) => pick === String(position)) || used.has(pick)) return false;
      used.add(pick);
    }
  }
  return true;
}

function wrongPositions(puzzle, run, picks) {
  const positions = indexes(picks.length);
  if (run.format === 'assemble') {
    return positions.filter(i => picks[i] !== optionId(i, run.layout[i].indexOf(0)));
  }
  // Break equal-distance ties in the author's declared order so paid reviews are stable.
  let nearest = positions;
  for (const order of acceptedOrders(puzzle)) {
    const wrong = positions.filter(i => run.layout[Number(picks[i])] !== order[i]);
    if (wrong.length < nearest.length) nearest = wrong;
  }
  return nearest;
}

export function puzzleSummary(puzzle, state) {
  const {id, title, difficulty, topics, revision} = puzzle;
  const {format, stakes, hinted, reward} = state?.clear ?? {};
  return {
    id, title, difficulty, topics, revision, slots: slots(puzzle).length,
    status: state?.clear ? 'completed' : state ? 'attempted' : 'new',
    clear: state?.clear ? {format, stakes, hinted, reward} : null, active: !!state && state.run.phase !== 'solved'
  };
}

export function puzzleView(puzzle, state) {
  const {problem, examples, approach, complexity} = puzzle;
  const view = {
    ...puzzleSummary(puzzle, state), problem, examples, version: state?.version ?? 0, run: null,
    walkthrough: state?.clear ? {approach, complexity, lines: puzzle.lines, arrangements: acceptedOrders(puzzle).length} : null
  };
  if (!state) return view;
  const {run} = state;
  const {format, stakes, hearts, phase, picks, last, layout} = run;
  const selectable = slots(puzzle);
  let next = 0;
  const lines = puzzle.lines.map(line => {
    if (typeof line === 'string') return line;
    const slot = next++;
    const choices = [line.correct, ...line.wrong.map(option => option.text)];
    const options = format === 'assemble' ? layout[slot].map((index, position) => ({
      id: optionId(slot, position), text: choices[index].trim(),
    })) : [];
    return {slot, indent: line.correct.match(/^\s*/)[0], options};
  });
  const pool = format === 'order' ? layout.map((index, position) => ({
    id: String(position), text: selectable[index].correct.trim(),
  })) : [];
  view.run = {format, stakes, hearts, phase, picks: [...picks], lines, pool, last: null};
  if (last) {
    view.run.last = {
      attempt: last.attempt,
      picks: [...last.picks],
      wrong: last.paid ? wrongPositions(puzzle, run, last.picks) : null,
    };
  }
  return view;
}

function begin(puzzle, state, action, body) {
  if (!stakes.includes(body.stakes)) throw puzzleError('Choose Practice or Risk.', 400);
  if (action === 'restart') {
    if (state?.run.phase !== 'defeated') throw puzzleError('Only a defeated run can restart.');
    return newRun(puzzle, state.run.format, body.stakes, state.run);
  }
  if (!formats.includes(body.format)) throw puzzleError('Choose how to build the solution.', 400);
  if (state && !state.clear) throw puzzleError('Finish this puzzle before changing formats.');
  if (state?.clear && body.stakes !== 'practice') throw puzzleError('Replays use Practice.');
  return newRun(puzzle, body.format, body.stakes, state?.run);
}

export function applyPuzzle(puzzle, state, action, body, balance) {
  if (!Object.hasOwn(fields, action) || !exact(body, ['submissionId', 'revision', 'version', ...fields[action]])
    || typeof body.submissionId !== 'string' || !keyPattern.test(body.submissionId) || !count(body.version)) {
    throw puzzleError('Invalid puzzle request.', 400);
  }
  if (body.revision !== puzzle.revision || (state && state.revision !== puzzle.revision)) {
    throw puzzleError('This puzzle edition has changed. Reopen Challenges.');
  }
  // The latest receipt covers a lost response. A later write advances the version
  // and makes older requests stale, without keeping a receipt for every line edit.
  const id = body.submissionId;
  const fingerprint = JSON.stringify([action, body.version, ...fields[action].map(key => body[key])]);
  if (state?.receipt.id === id && state.receipt.fingerprint === fingerprint) return state;
  if (state?.receipt.id === id || body.version !== (state?.version ?? 0)) {
    throw puzzleError('This run has changed. Reopen the puzzle to load your latest progress.');
  }
  const next = state ? structuredClone(state) : {revision: puzzle.revision, failures: 0, hints: 0, clear: null};
  next.receipt = {id, fingerprint};
  next.version = body.version + 1;
  if (action === 'start' || action === 'restart') {
    next.run = begin(puzzle, state, action, body);
    return next;
  }
  const {run} = next;
  if (!run) throw puzzleError('Start the puzzle first.');
  if (action === 'hint') {
    if (!run.last || body.attempt !== run.last.attempt) throw puzzleError('Select the latest failed submission.');
    if (run.last.paid) throw puzzleError('This submission already has a hint.');
    if (!(balance >= 1)) throw puzzleError('You need one diamond for this hint.');
    run.last.paid = true;
    next.hints++;
    return next;
  }
  if (run.phase !== 'playing') throw puzzleError('Start a new run to play again.');
  if (!validPicks(run, body.picks, action === 'submit')) throw puzzleError('Choose valid lines for the puzzle.', 400);
  run.picks = [...body.picks];
  if (action === 'draft') return next;
  if (wrongPositions(puzzle, run, run.picks).length) {
    run.last = {attempt: ++next.failures, picks: [...run.picks], paid: false};
    if (run.stakes === 'risk' && --run.hearts === 0) run.phase = 'defeated';
  } else {
    run.phase = 'solved';
    run.last = null;
    // Keep the winning picks across replays so restore can verify the original
    // reward. The proof stays private even in the post-clear library summary.
    next.clear ??= {
      format: run.format, stakes: run.stakes, reward: run.stakes === 'risk' ? 2 : 1, hinted: next.hints > 0,
      proof: {layout: run.layout, picks: run.picks, version: next.version, hints: next.hints},
    };
  }
  return next;
}

// A receipt describes the most recent mutation. Validate against the saved
// result so an imported receipt cannot acknowledge an edit it never stored.
function matchesReceipt({receipt, version, run}) {
  let request;
  try {request = JSON.parse(receipt.fingerprint);} catch {return false;}
  if (!Array.isArray(request) || request[1] !== version - 1) return false;
  const [action] = request;
  const matches = (...args) => JSON.stringify([action, version - 1, ...args]) === receipt.fingerprint;
  switch (action) {
    case 'start':
    case 'restart':
      return run.phase === 'playing' && !run.last && run.picks.every(pick => pick === null)
        && (action === 'start' ? matches(run.format, run.stakes) : matches(run.stakes));
    case 'draft':
      return run.phase === 'playing' && matches(run.picks);
    case 'submit':
      return matches(run.picks) && (run.phase === 'solved'
        || (!!run.last && !run.last.paid && same(run.picks, run.last.picks)));
    case 'hint':
      return !!run.last?.paid && matches(run.last.attempt);
    default:
      return false;
  }
}

function validLayout(puzzle, {format, layout}) {
  const size = slots(puzzle).length;
  if (format === 'order') {
    return permutation(layout, size) && !acceptedOrders(puzzle).some(order => same(order, layout));
  }
  return Array.isArray(layout) && layout.length === size && layout.every(row => permutation(row, 4));
}

function validClear(puzzle, {clear, run, version, hints}) {
  if (!exact(clear, ['format', 'stakes', 'hinted', 'reward', 'proof']) || !formats.includes(clear.format)
    || !stakes.includes(clear.stakes) || clear.reward !== (clear.stakes === 'risk' ? 2 : 1)) return false;
  const {proof} = clear;
  if (!exact(proof, ['layout', 'picks', 'version', 'hints']) || !count(proof.hints) || proof.hints > hints
    || clear.hinted !== (proof.hints > 0) || !count(proof.version)
    || proof.version < 2 + 2 * proof.hints || proof.version > version) return false;
  const winning = {format: clear.format, layout: proof.layout};
  if (!validLayout(puzzle, winning) || !validPicks(winning, proof.picks, true)
    || wrongPositions(puzzle, winning, proof.picks).length) return false;
  if (proof.version < version) return run.stakes === 'practice';
  return run.phase === 'solved' && run.format === clear.format && run.stakes === clear.stakes
    && hints === proof.hints && same(run.picks, proof.picks)
    && JSON.stringify(run.layout) === JSON.stringify(proof.layout);
}

function validHearts({run, failures}) {
  if (run.stakes === 'practice') return run.hearts === null && run.phase !== 'defeated';
  if (!count(run.hearts) || run.hearts > 3) return false;
  if ((run.hearts === 0) !== (run.phase === 'defeated')) return false;
  if (run.phase !== 'solved' && (run.last === null) !== (run.hearts === 3)) return false;

  // Risk can only restart after defeat. Every earlier run therefore accounts
  // for exactly three misses. Downgrading to Practice is permanent.
  const previousMisses = failures - (3 - run.hearts);
  return previousMisses >= 0 && previousMisses % 3 === 0;
}

export function validPuzzleState(puzzle, state) {
  if (!puzzle || !exact(state, ['revision', 'version', 'receipt', 'failures', 'hints', 'clear', 'run'])
    || state.revision !== puzzle.revision || !count(state.version) || state.version < 1
    || !count(state.failures) || !count(state.hints) || state.hints > state.failures
    || state.version >= Number.MAX_SAFE_INTEGER
    || !exact(state.receipt, ['id', 'fingerprint']) || typeof state.receipt.id !== 'string'
    || !keyPattern.test(state.receipt.id) || typeof state.receipt.fingerprint !== 'string'
    || state.receipt.fingerprint.length > 1024) return false;
  const {clear, run} = state;
  if (!exact(run, ['format', 'stakes', 'hearts', 'phase', 'layout', 'picks', 'last'])
    || !formats.includes(run.format) || !stakes.includes(run.stakes)
    || !['playing', 'defeated', 'solved'].includes(run.phase)) return false;
  // At least one start, one write per miss or hint, a winning submission
  // for a clear, and a second start if the hero is now replaying.
  const minimum = 1 + state.failures + state.hints + Number(!!clear) + Number(!!clear && run.phase !== 'solved');
  if (state.version < minimum) return false;
  if (!validLayout(puzzle, run) || !validPicks(run, run.picks, run.phase !== 'playing')) return false;
  if (clear !== null && !validClear(puzzle, state)) return false;
  if (!validHearts(state)) return false;
  if (run.phase === 'solved') {
    return !!clear && run.last === null && matchesReceipt(state) && wrongPositions(puzzle, run, run.picks).length === 0;
  }
  if (run.last === null) return matchesReceipt(state);
  const last = run.last;
  return exact(last, ['attempt', 'picks', 'paid']) && last.attempt === state.failures && last.attempt > 0
    && typeof last.paid === 'boolean' && (last.paid ? state.hints > 0 : state.hints < state.failures)
    && validPicks(run, last.picks, true) && wrongPositions(puzzle, run, last.picks).length > 0
    && (run.phase !== 'defeated' || same(last.picks, run.picks)) && matchesReceipt(state);
}
