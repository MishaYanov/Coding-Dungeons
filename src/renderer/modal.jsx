import React, { useLayoutEffect, useRef } from 'react';

export function Modal({ id, title, caption, className, description, closeLabel, closeId, close, blocked, emblem, children }) {
  const ref = useRef(null);
  const titleId = id + '-title';
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  const heading = <div><p className="eyebrow">{caption}</p><h2 id={titleId}>{title}</h2></div>;
  return (
    <dialog ref={ref} id={id + '-dialog'} className={className} aria-labelledby={titleId} aria-describedby={description}
      onCancel={(event) => {
        event.preventDefault();
        if (!blocked) close?.();
      }}>
      <div className={'dialog-header' + (emblem ? ' hero-header' : '')}>
        {emblem ? <div className="guide-identity"><span className="hero-emblem" aria-hidden="true">F</span>{heading}</div> : heading}
        {close && <button type="button" id={closeId} className="icon-button close-button" aria-label={closeLabel}
          disabled={blocked} onClick={close}>×</button>}
      </div>
      {children}
    </dialog>
  );
}
