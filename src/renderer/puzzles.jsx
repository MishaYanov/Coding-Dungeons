import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { puzzleDifficulties } from '../../lib/puzzles.mjs';
import { Modal } from './modal.jsx';
import { PuzzleRun } from './puzzle-run.jsx';

const titleCase = text => text[0].toUpperCase() + text.slice(1);
const progressNames = {new:'Untouched', attempted:'In progress', completed:'Solved'};
const clearLabel = clear => [
  clear.format === 'assemble' ? 'Assembly' : 'Reconstruction',
  titleCase(clear.stakes),
  clear.hinted ? 'Hint used' : 'Unaided',
].join(' · ');

function useLibrary(actions) {
  const [library, setLibrary] = useState({});
  useEffect(() => {
    let current = true;
    setLibrary({});
    actions.readPuzzles().then(({puzzles}) => {
      if (current) setLibrary({puzzles});
    }).catch(error => {
      if (current) setLibrary({error:error.message});
    });
    return () => { current = false; };
  }, [actions]);
  return library;
}

function tally(items) {
  return items.filter(item => item.clear).length + ' / ' + items.length;
}

export function PuzzleProgress({ actions }) {
  const {puzzles, error} = useLibrary(actions);
  if (!puzzles) return <p className="muted" role="status">{error || 'Reading puzzle progress…'}</p>;
  const solved = puzzles.filter(item => item.clear);
  return <section className="puzzle-progress">
    <div className="sheet-line"><h3>Coding Puzzles</h3><strong>{tally(puzzles)} solved</strong></div>
    {puzzleDifficulties.map(difficulty => {
      const tier = puzzles.filter(puzzle => puzzle.difficulty === difficulty);
      return <div className="sheet-line" key={difficulty}>
        <span>{titleCase(difficulty)}</span><span>{tally(tier)}</span>
      </div>;
    })}
    {!!solved.length && <details><summary>First clears</summary>
      <ul>{solved.map(item => <li key={item.id}><strong>{item.title}</strong>
        <span>{clearLabel(item.clear)}</span></li>)}</ul>
    </details>}
    <button type="button" className="button button-quiet" onClick={() => actions.openDialog('puzzles')}>Open Coding Puzzles</button>
  </section>;
}

function Library({ actions, filters, setFilters, open, previous }) {
  const {puzzles, error} = useLibrary(actions);
  const returning = useRef(null);
  useLayoutEffect(() => {
    returning.current?.focus();
  }, [puzzles]);
  if (!puzzles) return <p className="dialog-content" role="status">{error || 'Opening the puzzle library…'}</p>;
  const topics = [...new Set(puzzles.flatMap(puzzle => puzzle.topics))].sort();
  const active = puzzles.filter(item => item.active);
  const matches = puzzles.filter(item =>
    (!filters.difficulty || item.difficulty === filters.difficulty)
    && (!filters.topic || item.topics.includes(filters.topic))
    && (!filters.status || item.status === filters.status));
  const change = event => setFilters({...filters, [event.target.name]:event.target.value});

  return <div className="dialog-content puzzle-library">
    <div className="puzzle-library-heading">
      <strong>{tally(puzzles)} solved</strong>
      {active.length > 0 && <label className="control-label">Resume
        <select value="" onChange={event => open(event.target.value)}>
          <option value="" disabled>Choose an unfinished run</option>
          {active.map(item => <option value={item.id} key={item.id}>{item.title}</option>)}
        </select>
      </label>}
    </div>
    <div className="puzzle-filters">
      <label className="control-label">Difficulty
        <select name="difficulty" value={filters.difficulty} onChange={change}>
          <option value="">All difficulties</option>
          {puzzleDifficulties.map(difficulty => <option key={difficulty} value={difficulty}>
            {titleCase(difficulty)} · {tally(puzzles.filter(item => item.difficulty === difficulty))} solved
          </option>)}
        </select>
      </label>
      <label className="control-label">Topic
        <select name="topic" value={filters.topic} onChange={change}>
          <option value="">All topics</option>
          {topics.map(topic => <option key={topic} value={topic}>{topic}</option>)}
        </select>
      </label>
      <label className="control-label">Progress
        <select name="status" value={filters.status} onChange={change}>
          <option value="">Any progress</option>
          {Object.entries(progressNames).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
        </select>
      </label>
    </div>
    <p className="muted" role="status">{matches.length ? matches.length + (matches.length === 1 ? ' puzzle' : ' puzzles')
      : 'No puzzles match these filters. Try another topic or difficulty.'}</p>
    <ul aria-label="Puzzles" className="puzzle-list">
      {puzzleDifficulties.flatMap(difficulty => matches.filter(item => item.difficulty === difficulty).map(item =>
        <li key={item.id}><button type="button" ref={item.id === previous ? returning : null}
          aria-label={item.title} aria-describedby={'puzzle-info-' + item.id} onClick={() => open(item.id)}>
          <strong>{item.title}</strong>
          <span id={'puzzle-info-' + item.id}>
            <span className="puzzle-tier" data-tier={difficulty}>{titleCase(difficulty)}</span>
            <span>{item.topics.join(' · ')}</span>
            <span>{item.slots} lines</span>
            <span className="puzzle-state">{item.clear ? 'Solved · ' + clearLabel(item.clear) : progressNames[item.status]}</span>
          </span>
        </button></li>))}
    </ul>
  </div>;
}

function Brief({ puzzle }) {
  return <details open className="puzzle-brief">
    <summary>Problem and examples</summary>
    <p>{puzzle.problem}</p>
    <ul>{puzzle.examples.map((text, index) => <li key={index}><code>{text}</code></li>)}</ul>
  </details>;
}

function Start({ send, disabled }) {
  const [format, setFormat] = useState('assemble');
  const [stakes, setStakes] = useState('practice');
  return <form className="puzzle-start" onSubmit={event => {
    event.preventDefault();
    send('start', {format, stakes});
  }}>
    <fieldset disabled={disabled}>
      <legend>Choose a format for your first clear</legend>
      {[
        ['assemble', 'Assemble the Code', 'Choose one of four options for each missing line.'],
        ['order', 'Reconstruct the Code', 'Put the shuffled solution lines in a working order.'],
      ].map(([id, name, description]) => <label key={id}>
        <input type="radio" name="format" aria-label={name} value={id} checked={format === id}
          onChange={() => setFormat(id)} />
        <span><strong>{name}</strong>{description}</span>
      </label>)}
    </fieldset>
    <fieldset disabled={disabled}>
      <legend>Choose the stakes</legend>
      {[
        ['practice', 'Practice', 'Unlimited tries. Earn 1 diamond on your first clear.'],
        ['risk', 'Risk', 'Earn 2 diamonds. Lose a puzzle heart on each failed submit. After three misses, restart with reshuffled lines.'],
      ].map(([id, name, description]) => <label key={id}>
        <input type="radio" name="stakes" aria-label={name} value={id} checked={stakes === id}
          onChange={() => setStakes(id)} />
        <span><strong>{name}</strong>{description}</span>
      </label>)}
    </fieldset>
    <p className="muted">Your format locks until you solve the puzzle. Picks save automatically. Only Submit checks your solution, and campaign HP stays safe. After a failed submission, one diamond reveals its wrong lines.</p>
    <button type="submit" className="button button-primary" disabled={disabled}>Start puzzle</button>
  </form>;
}

function Walkthrough({ guide }) {
  const source = guide.lines.map(line => typeof line === 'string' ? line : line.correct).join('\n');
  return <section className="puzzle-walkthrough">
    <h3>Solution walkthrough</h3>
    <p>{guide.approach}</p>
    {guide.arrangements > 1 && <p>This is one of {guide.arrangements} accepted arrangements. The line numbers below follow this version.</p>}
    <pre><code>{source}</code></pre>
    <h4>Why each line works</h4>
    {guide.lines.map((line, index) => typeof line === 'string' ? null :
      <article key={index} className="field-card">
        <h4>Line {index + 1}</h4>
        <code>{line.correct.trim()}</code><p>{line.why}</p>
        <details><summary>Why the alternatives fail</summary>
          {line.wrong.map(option => <div key={option.text}><code>{option.text}</code><p>{option.why}</p></div>)}
        </details>
      </article>)}
    <h4>Complexity</h4><p>{guide.complexity}</p>
  </section>;
}

function Replay({ send, disabled }) {
  return <div className="puzzle-replay">
    <p className="muted">Replay either format in Practice. Only the first clear earns diamonds.</p>
    <div className="form-actions">
      <button className="button button-quiet" disabled={disabled} type="button"
        onClick={() => send('start', {format:'assemble', stakes:'practice'})}>Replay assembly</button>
      <button className="button button-quiet" disabled={disabled} type="button"
        onClick={() => send('start', {format:'order', stakes:'practice'})}>Replay reconstruction</button>
    </div>
  </div>;
}

function Puzzle({ id, actions, fallen, balance, busy, setBusy }) {
  const [puzzle, setPuzzle] = useState(null);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);
  const [award, setAward] = useState(0);
  const [runNumber, setRunNumber] = useState(0);
  const heading = useRef(null);
  const pending = useRef(null);
  const failed = useRef(null);
  useEffect(() => {
    let current = true;
    actions.readPuzzles(id).then(result => {
      if (current) setPuzzle(result.puzzle);
    }).catch(failure => {
      if (current) setError(failure.message);
    });
    return () => { current = false; };
  }, [actions, id, reload]);

  useLayoutEffect(() => {
    const node = heading.current;
    if (node) {
      node.focus({preventScroll:true});
      node.closest('.dialog-content').scrollTop = 0;
    }
  }, [puzzle?.id, puzzle?.run?.phase, runNumber]);

  function refresh() {
    failed.current = null;
    setPuzzle(null);
    setAward(0);
    setError('');
    setReload(value => value + 1);
  }

  async function send(action, data, retry = false) {
    if (pending.current || fallen || (failed.current && !retry)) return false;
    const request = retry ? failed.current : {action, body:{
      ...data, revision:puzzle.revision, version:puzzle.version, submissionId:crypto.randomUUID(),
    }};
    pending.current = request;
    setBusy(true);
    setError('');
    try {
      const result = await actions.submitExpedition('/api/puzzles/' + encodeURIComponent(id) + '/' + request.action,
        {body:request.body});
      failed.current = null;
      setPuzzle(result.puzzle);
      if (request.action === 'start' || request.action === 'restart') setRunNumber(value => value + 1);
      setAward(!puzzle.clear && result.puzzle.clear ? result.puzzle.clear.reward : 0);
      return true;
    } catch (failure) {
      // A lost response may already have settled. Retrying must reuse the exact request.
      failed.current = request;
      setError(failure.message);
      return false;
    } finally {
      pending.current = null;
      setBusy(false);
    }
  }

  const disabled = busy || fallen || Boolean(error);
  const errorPanel = error && <div className="puzzle-error" role="alert">
    <p>{error}</p>
    {failed.current && <button type="button" className="button button-quiet"
      onClick={() => send(null, null, true)}>Retry last action</button>}
    <button type="button" className="button button-quiet" onClick={refresh}>Reload saved puzzle</button>
  </div>;
  if (!puzzle) return <div className="dialog-content">{errorPanel || 'Opening puzzle…'}</div>;
  const {run, clear, walkthrough} = puzzle;
  const solved = run?.phase === 'solved';
  const title = <div className="puzzle-title">
    <div>
      <p className="eyebrow">{puzzle.difficulty.toUpperCase()} · {puzzle.topics.join(' · ')}</p>
      <h3 ref={heading} tabIndex={-1}>{puzzle.title}</h3>
    </div>
    {run && !solved && <div className="puzzle-life">
      <strong>{clear ? 'Replay' : titleCase(run.stakes)}</strong>
      {run.stakes === 'risk' && <>
        <span aria-hidden="true" className="puzzle-hearts">{'♥'.repeat(run.hearts)}{'♡'.repeat(3 - run.hearts)}</span>
        <span>{run.hearts} of 3 puzzle hearts</span>
      </>}
    </div>}
  </div>;
  const intro = <>
    {title}
    {fallen && <p className="muted">This hero has fallen. You can review puzzle progress and unlocked walkthroughs.</p>}
    <Brief puzzle={puzzle} />
  </>;
  if (!run || solved) return <div className="dialog-content puzzle-overview">
    {errorPanel}
    {intro}
    {!run && !clear && <Start send={send} disabled={disabled} />}
    {clear && <>
      <section className="puzzle-win" role="status">
        <h3>Puzzle solved</h3>
        <p>{award ? 'Earned ' + award + (award === 1 ? ' diamond' : ' diamonds') + '. ' : ''}First clear · {clearLabel(clear)}</p>
      </section>
      <Replay send={send} disabled={disabled} />
      <Walkthrough guide={walkthrough} />
    </>}
  </div>;

  return <PuzzleRun key={run.phase + '-' + runNumber} puzzle={puzzle} send={send} disabled={disabled} balance={balance} errorPanel={errorPanel}>
    {intro}
    {clear && <details>
      <summary>Review the unlocked solution or start another replay</summary>
      <p className="muted">Starting another replay replaces this practice draft.</p>
      <Replay send={send} disabled={disabled} />
      <Walkthrough guide={walkthrough} />
    </details>}
  </PuzzleRun>;
}

export function PuzzleBoard({ game, actions }) {
  const [id, setId] = useState(null);
  const [busy, setBusy] = useState(false);
  const [filters, setFilters] = useState({difficulty:'', topic:'', status:''});
  const previous = useRef(null);
  const balance = game.merchant?.balance ?? 0;

  function back() {
    if (!id) actions.openDialog('challenges');
    else {
      previous.current = id;
      setId(null);
    }
  }

  return <Modal id="puzzles" title="Coding Puzzles" caption={game.world.name.toUpperCase() + ' · CHALLENGES'}
    className="drawer puzzle-dialog" closeLabel="Close coding puzzles" close={actions.closeDialog} blocked={busy}>
    <div className="puzzle-bar">
      <button type="button" className="button button-quiet" disabled={busy} onClick={back}>
        {id ? 'Back to library' : 'Back to challenges'}
      </button>
      <strong>{balance} {balance === 1 ? 'diamond available' : 'diamonds available'}</strong>
    </div>
    {id ? <Puzzle key={id} id={id} actions={actions} balance={balance} fallen={game.combat?.fallen}
      busy={busy} setBusy={setBusy} /> :
      <Library actions={actions} filters={filters} setFilters={setFilters} open={setId} previous={previous.current} />}
  </Modal>;
}
