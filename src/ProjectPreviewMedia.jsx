import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { applyFirstSetup, curioCover, projectProfiles, tandemArt } from './ProjectProfiles';
import './project-profiles.css';
import { ProjectWalkthrough } from './ProjectWalkthrough';
import { WriteGuardComparison } from './WriteGuardComparison';
import { BeamCashCheckout } from './BeamCashCheckout';
import { ApplyFirstAlert } from './ApplyFirstAlert';
import { CurioGuide } from './CurioGuide';
import { WebPilotReview } from './WebPilotReview';
import { TandemQuiz } from './TandemQuiz';
import { CommitTrip, commitExamples } from './CommitTrip';
import { SkanPayCheckout } from './SkanPayCheckout';
import { beamCashDemo } from './portfolioData';

const previewPath = '/assets/project-previews/';
const warmed = new Set();
const walkthroughs = {
  skanpay: { Scene: SkanPayCheckout, className: 'sk-viewer', distance: 3.55 },
  writeguard: { Scene: WriteGuardComparison, className: 'wg-viewer', distance: 1, actionLabel: 'Terminal demo' },
  beamcash: { Scene: BeamCashCheckout, className: 'beam-viewer', distance: 2.96 },
  applyfirst: { Scene: ApplyFirstAlert, className: 'af-viewer', distance: 3.25 },
  curio: { Scene: CurioGuide, className: 'curio-viewer', distance: 4.15, actionLabel: 'Ask about beta' },
  webpilot: { Scene: WebPilotReview, className: 'wp-viewer', distance: 3.35 },
  tandem: { Scene: TandemQuiz, className: 'td-viewer', distance: 3.85, actionLabel: 'Visit Tandem' },
  commit: { Scene: CommitTrip, examples: commitExamples, className: 'ct-viewer', distance: 4.55, actionLabel: 'GitHub' },
};

export function preloadProjectPreview(project) {
  const sources = projectProfiles[project.slug].screens.map(frame => frame.src);
  if (project.slug === 'beamcash') sources.push(beamCashDemo.empty, beamCashDemo.received);
  if (project.slug === 'applyfirst') sources.push(...Object.values(applyFirstSetup));
  if (project.slug === 'curio') sources.push(curioCover);
  if (project.slug === 'tandem') sources.unshift(...Object.values(tandemArt));
  for (const src of sources) {
    if (warmed.has(src)) continue;
    warmed.add(src);
    const image = new Image();
    image.src = src;
    image.decode().catch(() => warmed.delete(src));
  }
}

function Screenshot({ file, alt, src, onReady, detail, hidden, slide }) {
  async function ready(event) {
    const img = event.currentTarget;
    try {
      await img.decode();
    } catch {
      return;
    }
    onReady(img.naturalWidth / img.naturalHeight);
  }

  return (
    <picture className={detail ? 'project-shot project-shot-detail' : 'project-shot'} {...slide}
      aria-hidden={hidden || undefined}>
      {!src && <source media="(max-width: 760px)" srcSet={previewPath + 'small/' + file + '.webp'} />}
      <img src={src || previewPath + file + '.webp'}
        className={detail ? 'quick-image' : 'cover-image'} alt={alt}
        loading={src || detail ? 'eager' : 'lazy'} decoding="async" onLoad={ready} />
    </picture>
  );
}

export function ProjectPreviewMedia({ project, detail, onDisplay, onPointerEnter }) {
  const [coverRatio, setCoverRatio] = useState(0);
  const [detailRatio, setDetailRatio] = useState(0);
  const showingDetail = Boolean(detail && detailRatio);
  useLayoutEffect(() => { onDisplay?.(showingDetail); }, [showingDetail, onDisplay]);
  return <div className="project-preview-image" data-detail={showingDetail} onPointerEnter={onPointerEnter}>
      <Screenshot file={project.previewImage || project.slug} alt={project.previewAlt}
        onReady={setCoverRatio} hidden={showingDetail || !coverRatio} />
      {project.quickImage && (detail || detailRatio > 0) &&
        <Screenshot file={project.quickImage} alt={project.quickImageAlt}
          onReady={setDetailRatio} detail hidden={!showingDetail} />}
    </div>;
}

function ScreenNote({ frame, active, Example }) {
  const { title, caption, detail, facts, figures, choice } = frame;
  const [checked, setChecked] = useState(true);
  const result = choice && (checked ? choice.on : choice.off);

  return <div className="screen-note" aria-hidden={!active}>
    <strong>{title}</strong>
    <p>{caption}</p>
    {Example && <Example />}
    {(facts || figures) && <dl className={'screen-example ' + (figures ? 'screen-figures' : 'screen-facts')}>
      {(facts || figures).map(([term, value]) => (
        <div key={term}><dt>{term}</dt><dd>{value}</dd></div>
      ))}
    </dl>}
    {choice && <div className="screen-example screen-choice">
      <label>
        <input type="checkbox" checked={checked} onChange={event => setChecked(event.target.checked)} />
        {choice.label}
      </label>
      <div className="screen-result"><span>{result[0]}</span><b>{result[1]}</b></div>
    </div>}
    <p>{choice && !checked ? choice.explanation : detail}</p>
  </div>;
}

export function ProjectPreviewDialog({ project, action, detailLabel, onClose, onNavigate }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const profile = projectProfiles[project.slug];
  const walkthrough = walkthroughs[project.slug];
  const Scene = walkthrough?.Scene;
  const frames = profile.screens;
  const [requested, setRequested] = useState(0);
  const [shown, setShown] = useState(0);
  const [ratios, setRatios] = useState({});
  const [zoomed, setZoomed] = useState(false);
  const swipe = useRef(null);
  const browsing = frames.length > 1 && !zoomed;

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  useLayoutEffect(() => {
    if (ratios[requested]) setShown(requested);
  }, [requested, ratios]);
  useLayoutEffect(() => {
    stage.current.scrollTo(0, 0);
    if (zoomed) {
      // Keep the zoom controls and the full panning area together on phones.
      const viewer = dialog.current;
      const evidence = stage.current.closest('.walkthrough-evidence');
      const header = viewer.querySelector('.project-viewer-heading');
      viewer.scrollTop += evidence.getBoundingClientRect().top - header.getBoundingClientRect().bottom;
    }
  }, [shown, zoomed]);

  function select(index) {
    setZoomed(false);
    setRequested(index);
  }

  // Dragging is optional. The labeled controls and arrow keys select the same views.
  function startSwipe(event) {
    if (!event.isPrimary || event.button !== 0) return;
    const slide = event.target.closest('[data-slide]');
    swipe.current = { x: event.clientX, y: event.clientY, index: slide?.dataset.slide };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function dragSwipe(event) {
    if (!swipe.current || !event.isPrimary) return;
    const dx = event.clientX - swipe.current.x;
    if (Math.abs(dx) < Math.abs(event.clientY - swipe.current.y)) return;
    event.currentTarget.style.setProperty('--drag', Math.max(-60, Math.min(60, dx * .45)) + 'px');
  }

  function finishSwipe(event) {
    const start = swipe.current;
    if (!start || !event.isPrimary) return;
    swipe.current = null;
    event.currentTarget.style.removeProperty('--drag');
    if (event.type !== 'pointerup') return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > Math.max(32, Math.abs(dy))) {
      select(Math.max(0, Math.min(frames.length - 1, shown - Math.sign(dx))));
    } else if (start.index !== undefined && Math.hypot(dx, dy) < 8) {
      select(Number(start.index));
    }
  }

  const titleId = 'project-screenshot-title';
  const phoneOnly = frames.every((_, index) => ratios[index] > 0 && ratios[index] < 0.8);
  const wideOnly = frames.every((_, index) => ratios[index] >= 1);
  const zoomControl = (
    <button className="project-viewer-zoom" type="button" aria-pressed={zoomed}
      onClick={() => setZoomed(!zoomed)}>{zoomed ? 'Fit to screen' : 'Zoom in'}</button>
  );
  const context = (
    <section className="project-profile-context" aria-label="Implementation and project links">
      <p>{profile.build}</p>
      <div className="project-profile-tech">
        <h4>Behind the project</h4>
        <ul>{profile.technology.map(tool => <li key={tool}>{tool}</li>)}</ul>
      </div>
      <div className="project-viewer-links">
        <a href={'#' + project.slug} onClick={event => {
          onNavigate(event);
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) dialog.current.close();
        }}>{detailLabel} <span aria-hidden="true">→</span></a>
        {action && <a href={action.href}>{walkthrough?.actionLabel || action.label} <span aria-hidden="true">↗</span></a>}
        {profile.source && profile.source !== action?.href &&
          <a href={profile.source}>GitHub <span aria-hidden="true">↗</span></a>}
      </div>
    </section>
  );

  return (
    <dialog ref={dialog} className={'project-viewer walkthrough-viewer ' + walkthrough.className}
      aria-labelledby={titleId} onClose={onClose}
      onClick={event => {
        if (event.target !== dialog.current) return;
        const { left, top, right, bottom } = dialog.current.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.current.close();
      }}>
      <header className="project-viewer-heading">
        <div><small>{project.availability}</small><h2 id={titleId}>{project.title}</h2></div>
        <button className="project-viewer-close" type="button" aria-label="Close preview"
          onClick={() => dialog.current.close()}><span aria-hidden="true">×</span></button>
      </header>
      <ProjectWalkthrough context={context} distance={walkthrough.distance}>
        <Scene heading={profile.heading} screens={frames} />
      </ProjectWalkthrough>
      <div className="walkthrough-evidence" data-enlarged={zoomed} data-phone-only={phoneOnly} data-wide-only={wideOnly}>
        <figure className="project-profile-figure" style={{ '--active': shown, '--count': frames.length }}>
          <div className="walkthrough-evidence-heading">
            <h3>Inside {project.title}</h3>
            {zoomControl}
          </div>
          {profile.scenario && !zoomed && <p className="walkthrough-scenario">
            {profile.scenario}
            {profile.reading && <a href={profile.reading.href} target="_blank" rel="noopener noreferrer">
              {profile.reading.label} <span aria-hidden="true">↗</span>
            </a>}
          </p>}
          {frames.length > 1 ? <div className="project-viewer-frames" role="group" aria-label="Product story"
            onKeyDown={event => {
              if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
              event.preventDefault();
              const buttons = [...event.currentTarget.children];
              const current = buttons.indexOf(event.target);
              const next = (current + (event.key === 'ArrowRight' ? 1 : -1) + frames.length) % frames.length;
              select(next);
              buttons[next].focus();
            }}>
            {frames.map(({ label }, index) => <button key={label} type="button" aria-pressed={shown === index}
              onClick={() => select(index)}>{label}</button>)}
          </div> : <ol className="project-story-steps">{project.summarySteps.map(step => <li key={step}>{step}</li>)}</ol>}
          <div ref={stage} className="project-viewer-screen" data-zoomed={zoomed} role="region"
            onPointerDown={browsing ? startSwipe : undefined} onPointerMove={browsing ? dragSwipe : undefined}
            onPointerUp={browsing ? finishSwipe : undefined} onPointerCancel={finishSwipe} onLostPointerCapture={finishSwipe}
            aria-label={zoomed ? 'Enlarged screenshot. Scroll to see more.' : 'Complete screenshot'} tabIndex={zoomed ? 0 : undefined}>
            <div className="project-viewer-canvas" style={{ '--image-ratio': ratios[shown] || 1 }}>
              {frames.map(({ alt, src }, i) => <Screenshot key={src} src={src} alt={alt}
                slide={browsing && ratios[i] ? {
                  'data-slide': i,
                  style: { '--offset': i - shown, '--ratio': ratios[i], zIndex: frames.length - Math.abs(i - shown) },
                } : undefined}
                hidden={shown !== i || !ratios[i]} onReady={ratio => setRatios(prev => ({ ...prev, [i]: ratio }))} />)}
            </div>
          </div>
          <figcaption className="project-viewer-notes">
            {zoomed && <p className="project-pan-hint">Scroll or swipe within the image to see more.</p>}
            <div className="screen-notes" aria-live="polite">
              {frames.map((frame, index) => (
                <ScreenNote key={frame.label} frame={frame} active={index === shown}
                  Example={walkthrough?.examples?.[frame.label]} />
              ))}
            </div>
          </figcaption>
        </figure>
      </div>
    </dialog>
  );
}
