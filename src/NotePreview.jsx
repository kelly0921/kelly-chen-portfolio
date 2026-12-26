import React, { useLayoutEffect, useRef, useState } from 'react';

export const worksheet = '/assets/conference-leverage-planner/06-one-page-final-plan.png';

// A short, reflowable preview of the Conference Leverage Planner. The original
// worksheet stays available directly, independent of the page turns.
const pages = [
  {
    label: 'Before you book',
    title: 'Would I go if I paid for it myself?',
    body: 'Choose one reason to go. Then decide how much you’d pay for that experience before you start looking for funding.',
    prompts: ['My main goal', 'The most I’d pay out of pocket', 'Go  /  Go if funded  /  Wait  /  Skip'],
  },
  {
    label: 'Funding',
    title: 'Who could help cover the trip?',
    body: 'Add up registration, travel, lodging and local expenses. Ask your department, career center or student organization about funding.',
    prompts: ['Total estimated cost', 'Amount I’m requesting', 'What I’ll share with my community'],
  },
  {
    label: 'At the conference',
    title: 'Which conversations are worth the wait?',
    body: 'Pick five sponsors you’d like to meet. Before joining a long line, name the team, role or question that makes it worth your time.',
    prompts: ['My first stop', 'A project I can talk about', 'One question for the team'],
  },
  {
    label: 'After the conference',
    title: 'What do I want to bring back?',
    body: 'Write down a detail from each conversation while it’s fresh. Use it in your follow-up, then share one useful discovery with someone who couldn’t go.',
    prompts: ['Someone I’ll follow up with', 'A detail from our conversation', 'One thing I’ll share back'],
  },
];

function BookCover() {
  return (
    <span className="pocket-cover" aria-hidden="true">
      Conference <b>Playbook</b>
      <svg viewBox="0 0 120 68" fill="none">
        <circle cx="84" cy="31" r="21" fill="#ffcd80" />
        <path d="M0 60V37H18V22H32V36H54V43H69V25H76V45H97V31H109V18H120V68H0Z" fill="#c77c60" />
        <path d="M0 67V43H21V30H34V49H43V23H47V14H51V8H54V14H58V23H62V46H74V36H89V54H101V38H114V49H120V68Z" fill="#3b3045" />
        <path d="M52 10V2M25 36H28M25 42H28M48 29H50M55 29H57M48 36H50M55 36H57M48 43H50M55 43H57M79 42H83M79 48H83M106 45H109M106 51H109" stroke="#ffd594" strokeWidth="2" />
        <path d="M3 61Q53 66 120 59" stroke="#ffd594" strokeDasharray="3 4" />
      </svg>
    </span>
  );
}

export function PocketBook({ onOpen }) {
  return (
    <button className="pocket-book" type="button" onClick={onOpen} aria-haspopup="dialog" aria-label="Flip through the Conference Playbook preview">
      <span className="pocket-pages"><BookCover /></span>
      <span>Flip through <span aria-hidden="true">↗</span></span>
    </button>
  );
}

function Playbook() {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  function turn(delta) {
    setIndex(current => Math.max(0, Math.min(pages.length - 1, current + delta)));
  }
  function swipe(event) {
    if (!touch.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touch.current.clientX;
    const dy = clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) turn(dx < 0 ? 1 : -1);
  }
  useLayoutEffect(() => {
    function onKey(event) {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'ArrowRight') turn(1);
      if (event.key === 'ArrowLeft') turn(-1);
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  return (
    <>
      <div className="guide-pages"
        onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
        onTouchEnd={swipe} onTouchCancel={() => { touch.current = null; }}>
        <BookCover />
        {pages.map((page, i) => (
          <div key={page.label} className="guide-leaf" aria-hidden={index !== i}
            data-turned={i < index} style={{ zIndex: pages.length - i }}>
            <span>{page.label}</span>
            <h3>{page.title}</h3>
            <p>{page.body}</p>
            <ul>{page.prompts.map(prompt => <li key={prompt}>{prompt}</li>)}</ul>
            <span className="guide-number">{i + 1}</span>
          </div>
        ))}
      </div>
      <div className="guide-controls">
        <button type="button" onClick={() => turn(-1)} aria-disabled={!index}>← Back</button>
        <span aria-live="polite" aria-atomic="true">
          {index + 1} / {pages.length}<span className="note-sr"> · {pages[index].title}</span>
        </span>
        <button type="button" onClick={() => turn(1)} aria-disabled={index === pages.length - 1}>Next →</button>
      </div>
      <a className="guide-worksheet" href={worksheet} target="_blank" rel="noreferrer">Open the one-page worksheet ↗</a>
    </>
  );
}

export function NotePreview({ email, onClose }) {
  const dialog = useRef(null);
  const [zoom, setZoom] = useState(false);
  useLayoutEffect(() => { dialog.current.showModal(); }, []);
  return (
    <dialog ref={dialog} className={`note-viewer ${email ? 'email-preview' : 'guide-preview'}`}
      aria-labelledby="note-preview-title" onClose={onClose}
      onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
      <div className="note-viewer-body">
        <div className="note-bar">
          <h2 id="note-preview-title">{email ? 'Sample email' : 'Conference Playbook'}</h2>
          <button type="button" onClick={() => dialog.current.close()}>Close ×</button>
        </div>
        {email ? (
          <>
            <div className="sample-caption">
              <span>ApplyFirst demo · Example opening</span>
              <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? 'Fit image' : 'Zoom in'}</button>
            </div>
            <div className="sample-window" data-zoom={zoom} tabIndex={0} role="region" aria-label="Sample alert screenshot">
              <img src={email.src} alt={email.alt} width="1200" height="1356" />
            </div>
          </>
        ) : <Playbook />}
      </div>
    </dialog>
  );
}
