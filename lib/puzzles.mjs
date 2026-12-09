export const puzzleDifficulties = ['easy','medium','hard','expert','legendary'];
export const supportsPuzzles = world => world === 'typescript' || world === 'rust';
const formats = ['assemble','order'];
const stakes = ['practice','risk'];
const fields = {start:['format','stakes'], restart:['stakes'], draft:['picks'], submit:['picks'], hint:['attempt']};
const keyPattern = /^[a-zA-Z0-9_-]{1,64}$/;
const count = n => Number.isSafeInteger(n) && n >= 0;
const same = (a,b) => a.length === b.length && a.every((value,i) => value === b[i]);
const slots = puzzle => puzzle.lines.filter(line => typeof line !== 'string');
const indexes = length => Array.from({length}, (_,i) => i);
const permutation = (values,length) => Array.isArray(values) && values.length === length
  && indexes(length).every(i => values.includes(i));

function exact(value, keys) {
  return !!value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value,key));
}

export function puzzleError(message,status=409) {
  return Object.assign(new Error(message), {status,code:'PUZZLE_ERROR'});
}

export function puzzleFunds(states) {
  let earned = 0;
  let hints = 0;
  for (const state of states) {
    earned += state.clear?.reward ?? 0;
    hints += state.hints;
  }
  return {earned,hints};
}

function shuffle(length) {
  const values = indexes(length);
  for (let i=length-1; i>0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [values[i],values[j]] = [values[j],values[i]];
  }
  return values;
}

export function acceptedOrders(puzzle) {
  return [indexes(slots(puzzle).length), ...(puzzle.orders ?? [])];
}

function newRun(puzzle,format,stakes,previous) {
  const length = slots(puzzle).length;
  let layout;
  if (format === 'order') {
    const accepted = acceptedOrders(puzzle);
    do {
      layout = shuffle(length);
    } while (accepted.some(order => same(order,layout)) || (previous?.format === format && same(previous.layout,layout)));
  } else {
    layout = indexes(length).map(() => shuffle(4));
    if (previous?.format === format && layout.every((row,i) => same(row,previous.layout[i]))) {
      layout[0].reverse();
    }
  }
  return {format,stakes,hearts:stakes === 'risk' ? 3 : null,phase:'playing',
    layout,picks:Array(length).fill(null),last:null};
}

// Public IDs refer only to positions in this run's shuffled options.
function optionId(slot,position) {
  return slot + '-' + position;
}

function validPicks(run,picks,complete) {
  if (!Array.isArray(picks) || picks.length !== run.layout.length) return false;
  const used = new Set();
  for (let i=0; i<picks.length; i++) {
    const pick = picks[i];
    if (pick === null && !complete) continue;
    if (run.format === 'assemble') {
      if (!run.layout[i].some((_,position) => pick === optionId(i,position))) return false;
    } else {
      if (!run.layout.some((_,position) => pick === String(position)) || used.has(pick)) return false;
      used.add(pick);
    }
  }
  return true;
}

function wrongPositions(puzzle,run,picks) {
  const positions = indexes(picks.length);
  if (run.format === 'assemble') {
    return positions.filter(i => picks[i] !== optionId(i,run.layout[i].indexOf(0)));
  }
  // Break equal-distance ties in the author's declared order so paid reviews are stable.
  let nearest = positions;
  for (const order of acceptedOrders(puzzle)) {
    const wrong = positions.filter(i => run.layout[Number(picks[i])] !== order[i]);
    if (wrong.length < nearest.length) nearest = wrong;
  }
  return nearest;
}

export function puzzleSummary(puzzle,state) {
  const {id,title,difficulty,topics,revision} = puzzle;
  return {id,title,difficulty,topics,revision,slots:slots(puzzle).length,
    status:state?.clear ? 'completed' : state ? 'attempted' : 'new',
    clear:state?.clear ? {...state.clear} : null,active:state?.run.phase === 'playing' || state?.run.phase === 'defeated'};
}

export function puzzleView(puzzle,state) {
  const {problem,examples,approach,complexity} = puzzle;
  const view = {...puzzleSummary(puzzle,state),problem,examples,version:state?.version ?? 0,run:null,
    walkthrough:state?.clear ? {approach,complexity,lines:puzzle.lines} : null};
  if (!state) return view;
  const {run} = state;
  const {format,stakes,hearts,phase,picks,last,layout} = run;
  const selectable = slots(puzzle);
  let next = 0;
  const lines = puzzle.lines.map(line => {
    if (typeof line === 'string') return line;
    const slot = next++;
    const choices = [line.correct,...line.wrong.map(option => option.text)];
    const options = format === 'assemble' ? layout[slot].map((index,position) => ({
      id:optionId(slot,position),text:choices[index].trim(),
    })) : [];
    return {slot,indent:line.correct.match(/^\s*/)[0],options};
  });
  const pool = format === 'order' ? layout.map((index,position) => ({
    id:String(position),text:selectable[index].correct.trim(),
  })) : [];
  view.run = {format,stakes,hearts,phase,picks:[...picks],lines,pool,
    last:last ? {attempt:last.attempt,picks:[...last.picks],wrong:last.paid ? wrongPositions(puzzle,run,last.picks) : null} : null};
  return view;
}

function begin(puzzle,state,action,body) {
  if (!stakes.includes(body.stakes)) throw puzzleError('Choose Practice or Risk.',400);
  if (action === 'restart') {
    if (state?.run.phase !== 'defeated') throw puzzleError('Only a defeated run can restart.');
    return newRun(puzzle,state.run.format,body.stakes,state.run);
  }
  if (!formats.includes(body.format)) throw puzzleError('Choose how to build the solution.',400);
  if (state && !state.clear) throw puzzleError('Finish this puzzle before changing formats.');
  if (state?.clear && body.stakes !== 'practice') throw puzzleError('Replays use Practice.');
  return newRun(puzzle,body.format,body.stakes,state?.run);
}

export function applyPuzzle(puzzle,state,action,body,balance) {
  if (!Object.hasOwn(fields,action) || !exact(body,['submissionId','revision','version',...fields[action]])
    || typeof body.submissionId !== 'string' || !keyPattern.test(body.submissionId) || !count(body.version)) {
    throw puzzleError('Invalid puzzle request.',400);
  }
  if (body.revision !== puzzle.revision || (state && state.revision !== puzzle.revision)) {
    throw puzzleError('This puzzle edition has changed. Reopen Challenges.');
  }
  // The latest receipt covers a lost response. A later write advances the version
  // and makes older requests stale, without keeping a receipt for every line edit.
  const id = body.submissionId;
  const fingerprint = JSON.stringify([action,body.version,...fields[action].map(key => body[key])]);
  if (state?.receipt.id === id && state.receipt.fingerprint === fingerprint) return state;
  if (state?.receipt.id === id || body.version !== (state?.version ?? 0)) {
    throw puzzleError('This run has changed. Reopen the puzzle to load your latest progress.');
  }
  const next = state ? structuredClone(state) : {revision:puzzle.revision,failures:0,hints:0,clear:null};
  next.receipt = {id,fingerprint};
  next.version = body.version+1;
  if (action === 'start' || action === 'restart') {
    next.run = begin(puzzle,state,action,body);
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
  if (!validPicks(run,body.picks,action === 'submit')) throw puzzleError('Choose valid lines for the puzzle.',400);
  run.picks = [...body.picks];
  if (action === 'draft') return next;
  if (wrongPositions(puzzle,run,run.picks).length) {
    run.last = {attempt:++next.failures,picks:[...run.picks],paid:false};
    if (run.stakes === 'risk' && --run.hearts === 0) run.phase = 'defeated';
  } else {
    run.phase = 'solved';
    run.last = null;
    next.clear ??= {format:run.format,stakes:run.stakes,reward:run.stakes === 'risk' ? 2 : 1,hinted:next.hints>0};
  }
  return next;
}

export function validPuzzleState(puzzle,state) {
  if (!puzzle || !exact(state,['revision','version','receipt','failures','hints','clear','run'])
    || state.revision !== puzzle.revision || !count(state.version) || state.version < 1
    || !count(state.failures) || !count(state.hints) || state.hints > state.failures
    || state.version < 1+state.failures+state.hints+Number(!!state.clear)
    || !exact(state.receipt,['id','fingerprint']) || typeof state.receipt.id !== 'string'
    || !keyPattern.test(state.receipt.id) || typeof state.receipt.fingerprint !== 'string'
    || state.receipt.fingerprint.length > 1024) return false;
  const {clear,run} = state;
  if (clear !== null && (!exact(clear,['format','stakes','hinted','reward']) || !formats.includes(clear.format)
    || !stakes.includes(clear.stakes) || clear.reward !== (clear.stakes === 'risk' ? 2 : 1)
    || typeof clear.hinted !== 'boolean' || (clear.hinted && !state.hints))) return false;
  if (!exact(run,['format','stakes','hearts','phase','layout','picks','last'])
    || !formats.includes(run.format) || !stakes.includes(run.stakes)
    || !['playing','defeated','solved'].includes(run.phase)) return false;
  const size = slots(puzzle).length;
  if (run.format === 'order' ? !permutation(run.layout,size)
    : !Array.isArray(run.layout) || run.layout.length !== size || !run.layout.every(row => permutation(row,4))) return false;
  if (run.stakes === 'risk') {
    if (!count(run.hearts) || run.hearts>3 || (run.hearts===0) !== (run.phase==='defeated')
      || state.failures < 3-run.hearts || (clear && run.phase !== 'solved')) return false;
  } else if (run.hearts !== null || run.phase==='defeated') return false;
  if (!validPicks(run,run.picks,run.phase !== 'playing')) return false;
  if (run.phase === 'solved') {
    return !!clear && run.last === null && wrongPositions(puzzle,run,run.picks).length === 0
      && (run.stakes !== 'risk' || (clear.stakes === 'risk' && clear.format === run.format));
  }
  if (run.last === null) return run.stakes === 'practice' || run.hearts === 3;
  const last = run.last;
  return exact(last,['attempt','picks','paid']) && last.attempt === state.failures && last.attempt > 0
    && typeof last.paid === 'boolean' && (last.paid ? state.hints > 0 : state.hints < state.failures)
    && validPicks(run,last.picks,true) && wrongPositions(puzzle,run,last.picks).length > 0
    && (run.phase !== 'defeated' || same(last.picks,run.picks));
}
