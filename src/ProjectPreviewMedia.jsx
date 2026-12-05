import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projectProfiles } from './ProjectProfiles';
import './project-profiles.css';

const previewPath = '/assets/project-previews/';
const warmed = new Set();

function previewFrames(project) {
  const frames = [{ file: project.previewImage || project.slug, label: project.previewLabel, alt: project.previewAlt, caption: project.contribution }];
  if (project.quickImage) frames.push({ file: project.quickImage, label: project.quickLabel, alt: project.quickImageAlt, caption: project.quickContribution });
  if (project.storyFrame) frames.push(project.storyFrame);
  return frames;
}

export function preloadProjectPreview(project) {
  for (const { file } of previewFrames(project)) {
    if (warmed.has(file)) continue;
    warmed.add(file);
    const image = new Image();
    image.src = previewPath + 'large/' + file + '.webp';
    image.decode().catch(() => warmed.delete(file));
  }
}

function Screenshot({ file, alt, enlarged, onReady, detail, hidden }) {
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
    <picture className={detail ? 'project-shot project-shot-detail' : 'project-shot'}
      aria-hidden={hidden || undefined}>
      {!enlarged && <source media="(max-width: 760px)" srcSet={previewPath + 'small/' + file + '.webp'} />}
      <img src={previewPath + (enlarged ? 'large/' : '') + file + '.webp'}
        className={detail ? 'quick-image' : 'cover-image'} alt={alt}
        loading={enlarged || detail ? 'eager' : 'lazy'} decoding="async" onLoad={ready} />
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

export function ProjectPreviewDialog({ project, action, detailLabel, onClose, onNavigate }) {
  const dialog = useRef(null);
  const stage = useRef(null);
  const frames = previewFrames(project);
  const profile = projectProfiles[project.slug];
  const [requested, setRequested] = useState(0);
  const [shown, setShown] = useState(0);
  const [ratios, setRatios] = useState({});
  const [manual, setManual] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  useLayoutEffect(() => {
    if (ratios[requested]) setShown(requested);
  }, [requested, ratios]);
  useLayoutEffect(() => { stage.current.scrollTo(0, 0); }, [shown, zoomed]);

  // Give the opening frame time to read; manual interaction takes over immediately.
  const playable = Boolean(ratios[0] && ratios[1]);
  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!playable || manual || motion.matches) return;
    const timer = window.setTimeout(() => setRequested(1), 4800);
    const stop = () => window.clearTimeout(timer);
    motion.addEventListener('change', stop);
    return () => { stop(); motion.removeEventListener('change', stop); };
  }, [playable, manual]);

  function select(index) {
    setManual(true);
    setZoomed(false);
    setRequested(index);
  }

  const titleId = 'project-screenshot-title';
  const portrait = ratios[shown] > 0 && ratios[shown] < 0.8;
  const phoneOnly = frames.every((_, index) => ratios[index] > 0 && ratios[index] < 0.8);
  return (
    <dialog ref={dialog} className="project-viewer" aria-labelledby={titleId} onClose={onClose}
      onKeyDown={() => setManual(true)} onPointerDown={() => setManual(true)}
      onClick={event => {
        if (event.target !== dialog.current) return;
        const { left, top, right, bottom } = dialog.current.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.current.close();
      }}>
      <header className="project-viewer-heading">
        <div><small>{project.availability}</small><h2 id={titleId}>{project.title}</h2></div>
        <button className="project-viewer-zoom" type="button" aria-pressed={zoomed}
          onClick={() => { setManual(true); setZoomed(!zoomed); }}>{zoomed ? 'Fit to screen' : 'Zoom in'}</button>
        <button className="project-viewer-close" type="button" aria-label="Close preview"
          onClick={() => dialog.current.close()}><span aria-hidden="true">×</span></button>
      </header>
      <p className="project-viewer-purpose">{project.preview}</p>
      <div className="project-profile-spread" data-enlarged={zoomed} data-phone-only={phoneOnly}>
        <div className="project-profile-lead">
          <h3 id="project-profile-heading">{profile.heading}</h3>
          <p>{profile.story}</p>
        </div>
        <figure className="project-profile-figure">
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
          <div ref={stage} className="project-viewer-screen" data-portrait={portrait} data-zoomed={zoomed} style={{ '--image-ratio': ratios[shown] || 1 }} role="region"
            aria-label={zoomed ? 'Enlarged screenshot. Scroll to see more.' : 'Complete screenshot'} tabIndex={zoomed ? 0 : undefined}>
            <div className="project-viewer-canvas" style={{ '--image-ratio': ratios[shown] || 1 }}>
              {!ratios[0] && <picture className="project-shot preview-placeholder" aria-hidden="true">
                <img src={previewPath + frames[0].file + '.webp'} alt="" />
              </picture>}
              {frames.map(({ file, alt }, i) => <Screenshot key={file} file={file} alt={alt} enlarged
                hidden={shown !== i || !ratios[i]} onReady={ratio => setRatios(prev => ({ ...prev, [i]: ratio }))} />)}
            </div>
          </div>
          <figcaption className="project-viewer-notes">
            {zoomed && <p className="project-pan-hint">Scroll or swipe within the image to see more.</p>}
            <p aria-live="polite">{frames[shown].caption}</p>
          </figcaption>
        </figure>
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
            {action && <a href={action.href}>{action.label} <span aria-hidden="true">↗</span></a>}
            {profile.source && profile.source !== action?.href &&
              <a href={profile.source}>Source on GitHub <span aria-hidden="true">↗</span></a>}
          </div>
        </section>
      </div>
    </dialog>
  );
}
