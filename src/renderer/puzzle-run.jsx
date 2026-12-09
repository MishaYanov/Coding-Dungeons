import React, { useLayoutEffect, useRef, useState } from 'react';

const dragType = 'application/x-coding-dungeons-line';

function snippet(line, picks, pool) {
  const choices = pool.length ? pool : line.options;
  return choices.find(choice => choice.id === picks[line.slot])?.text ?? '';
}

function Program({ run, picks, wrong, editing }) {
  const reorder = run.format === 'order';
  const selected = useRef(null);
  useLayoutEffect(() => {
    const line = selected.current;
    if (!line) return;
    const viewport = line.parentElement;
    const top = line.offsetTop;
    if (top < viewport.scrollTop || top + line.offsetHeight > viewport.scrollTop + viewport.clientHeight) {
      viewport.scrollTop = top - (viewport.clientHeight - line.offsetHeight) / 2;
    }
  }, [editing?.active]);

  return <div className="puzzle-program" aria-label={editing ? 'Assembled code' : 'Submitted code'} role="group">
    {run.lines.map((line, index) => {
      const number = <span className="puzzle-line-number" aria-hidden="true">{index + 1}</span>;
      if (typeof line === 'string') return <div key={index} className="puzzle-fixed">{number}<code>{line}</code></div>;
      const {slot} = line;
      const text = snippet(line, picks, run.pool);
      const flagged = wrong?.includes(slot);
      const contents = <>
        {number}
        <code>{line.indent}{text || '…'}</code>
        {flagged && <strong>Wrong line</strong>}
      </>;
      if (!editing) return <div key={index} className="puzzle-fixed" data-wrong={flagged}>{contents}</div>;
      const current = slot === editing.active;
      return <button type="button" key={index} ref={current ? selected : null}
        aria-label={'Position ' + (slot + 1) + ', ' + (text || 'empty') + (flagged ? ', wrong line' : '')}
        data-wrong={flagged} aria-pressed={current} disabled={editing.disabled} onClick={() => editing.select(slot)}
        draggable={reorder && !!text && !editing.disabled}
        onDragStart={event => event.dataTransfer.setData(dragType, picks[slot])}
        onDragOver={event => {
          if (reorder && !editing.disabled && event.dataTransfer.types.includes(dragType)) event.preventDefault();
        }}
        onDrop={event => {
          event.preventDefault();
          if (!reorder || editing.disabled) return;
          const id = event.dataTransfer.getData(dragType);
          if (run.pool.some(option => option.id === id)) editing.place(id, slot);
        }}>{contents}</button>;
    })}
  </div>;
}

function Hint({ run, disabled, balance, send }) {
  const [confirm, setConfirm] = useState(false);
  if (run.last.wrong) return null;
  if (confirm) return <div className="puzzle-hint form-actions">
    <span>Mark every wrong position in your last submission?</span>
    <button type="button" className="button button-primary" disabled={disabled || balance < 1}
      onClick={() => send('hint', {attempt:run.last.attempt})}>Spend 1 diamond</button>
    <button type="button" className="button button-quiet" disabled={disabled} onClick={() => setConfirm(false)}>Cancel</button>
  </div>;
  return <div className="puzzle-hint form-actions">
    <button type="button" className="button button-quiet" disabled={disabled || balance < 1}
      onClick={() => setConfirm(true)}>Reveal wrong lines · 1 diamond</button>
    {balance < 1 && <span>Earn a diamond by solving another puzzle or defeating the goblin.</span>}
  </div>;
}

function Feedback({ run, changed, children }) {
  const {wrong} = run.last;
  const review = useRef(null);
  useLayoutEffect(() => {
    // A purchase made after editing should reveal the original submission immediately.
    if (wrong && review.current) review.current.open = true;
  }, [Boolean(wrong)]);
  return <section className="puzzle-feedback">
    <p role="status">{run.phase === 'defeated' ? 'Out of puzzle hearts. Review your submission before restarting.'
      : changed ? 'Your edits are saved. Submit again when ready.' : 'That solution failed. Review your choices and try again.'}</p>
    {wrong && <p>{run.format === 'order' ? 'Marked positions need to change for one valid arrangement.'
      : 'Your hint marks the wrong lines in the submitted solution.'}</p>}
    {children}
    {changed && <details ref={review}>
      <summary>Review last submission</summary>
      <Program run={run} picks={run.last.picks} wrong={wrong} />
    </details>}
  </section>;
}

function firstGap(picks) {
  const next = picks.indexOf(null);
  return next < 0 ? 0 : next;
}

export function PuzzleRun({ puzzle, send, disabled, balance, errorPanel, children }) {
  const {run, slots} = puzzle;
  const {picks, last} = run;
  const [active, setActive] = useState(() => firstGap(picks));
  const choiceHeading = useRef(null);
  const status = useRef(null);
  const order = run.format === 'order';
  const lineNumber = run.lines.findIndex(line => line.slot === active) + 1;
  const defeated = run.phase === 'defeated';
  const complete = picks.every(Boolean);
  const changed = Boolean(last && picks.some((value, index) => last.picks[index] !== value));
  const editable = !disabled && !defeated;
  const flagged = changed ? null : last?.wrong;
  const available = order ? run.pool.filter(option => !picks.includes(option.id))
    : run.lines[lineNumber - 1].options;

  useLayoutEffect(() => {
    if (last) status.current?.focus();
  }, [last?.attempt, last?.wrong != null]);

  function select(slot) {
    setActive(slot);
    choiceHeading.current?.focus();
  }

  async function save(next, target) {
    if (!editable) return;
    if (next.every((value, index) => picks[index] === value) || await send('draft', {picks:next})) select(target);
  }

  function place(id, target = active) {
    const next = [...picks];
    const previous = order ? next.indexOf(id) : -1;
    if (previous >= 0) next[previous] = next[target];
    next[target] = id;
    const gap = next.indexOf(null, target + 1);
    const nextPosition = gap >= 0 ? gap : next.includes(null) ? firstGap(next) : target;
    return save(next, nextPosition);
  }

  function move(delta) {
    const target = active + delta;
    const next = [...picks];
    [next[target], next[active]] = [next[active], next[target]];
    return save(next, target);
  }

  return <>
    <div className="dialog-content puzzle-play">
      {children}
      <div ref={status} tabIndex={-1} className="puzzle-status">
        {last && <Feedback key={last.attempt} run={run} changed={changed}>
          <Hint run={run} disabled={disabled} balance={balance} send={send} />
        </Feedback>}
      </div>
      <div className="puzzle-workspace">
        <section>
          <div className="puzzle-section-title">
            <h4>{defeated ? 'Final submission' : 'Your program'}</h4>
            <span aria-live="polite">{picks.filter(Boolean).length} / {slots} placed</span>
          </div>
          <Program run={run} picks={picks} wrong={flagged}
            editing={defeated ? null : {active, disabled, select, place}} />
        </section>
        {defeated ? <section className="puzzle-defeat">
          <h4>Start a fresh run</h4>
          <p>Restarting clears your selections and shuffles the lines. Risk restores three puzzle hearts. Switching to Practice locks the reward at one diamond.</p>
          <div className="form-actions">
            <button type="button" className="button button-primary" disabled={disabled}
              onClick={() => send('restart', {stakes:'risk'})}>Restart in Risk</button>
            <button type="button" className="button button-quiet" disabled={disabled}
              onClick={() => send('restart', {stakes:'practice'})}>Restart in Practice</button>
          </div>
        </section> : <section className="puzzle-choices">
          <h4 tabIndex={-1} ref={choiceHeading}>{order ? 'Reconstruct the Code' : 'Assemble the Code'} · Line {lineNumber}</h4>
          {order ? <>
            <p>Tap a position, then a line from the pile. Drag placed lines to swap them, or use the movement buttons.</p>
            <div className="form-actions">
              <button type="button" className="button button-quiet" disabled={!editable || !picks[active] || active === 0}
                onClick={() => move(-1)}>Move up</button>
              <button type="button" className="button button-quiet" disabled={!editable || !picks[active] || active === slots - 1}
                onClick={() => move(1)}>Move down</button>
              <button type="button" className="button button-quiet" disabled={!editable || !picks[active]}
                onClick={() => save(picks.with(active, null), active)}>Return to pile</button>
            </div>
            <h4>{available.length ? 'Shuffled lines' : 'All lines placed'}</h4>
          </> : <p>Choose a line to fill this position. Select any position in your program to revise it.</p>}
          <div className="puzzle-options">
            {available.map((option, index) => <button type="button" key={option.id} disabled={!editable}
              draggable={order && editable} onDragStart={event => event.dataTransfer.setData(dragType, option.id)}
              aria-pressed={order ? undefined : picks[active] === option.id} onClick={() => place(option.id)}>
              {!order && <span aria-hidden="true">{'ABCD'[index]}</span>}
              <code>{option.text}</code>
            </button>)}
          </div>
        </section>}
      </div>
    </div>
    {(!defeated || errorPanel) && <footer className="puzzle-controls">
      {errorPanel}
      {!defeated && <>
        <div className="form-actions">
          <button type="button" className="button button-quiet" disabled={active === 0}
            onClick={() => select(active - 1)}>Previous line</button>
          <button type="button" className="button button-quiet" disabled={active === slots - 1}
            onClick={() => select(active + 1)}>Next line</button>
        </div>
        <button type="button" className="button button-primary" disabled={!editable || !complete || Boolean(last && !changed)}
          onClick={() => send('submit', {picks})}>Submit solution</button>
      </>}
    </footer>}
  </>;
}
