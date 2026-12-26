import React, { useEffect, useRef, useState } from 'react';
import { curioClip, curioCover } from './ProjectProfiles';
import './curio-guide.css';

function LinkIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <path d="M14 6l1-1a4.24 4.24 0 0 1 6 6l-4 4a4.24 4.24 0 0 1-6 0M10 18l-1 1a4.24 4.24 0 0 1-6-6l4-4a4.24 4.24 0 0 1 6 0" />
  </svg>;
}

function Video() {
  const clip = useRef(null);
  const userPaused = useRef(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  // A narrow stage covers the video earlier than a wide one. Follow the
  // actual fade, including the easing after the last scroll event.
  useEffect(() => {
    const page = clip.current.parentElement;
    const panel = page.closest('.walkthrough-panel');
    const dialog = page.closest('dialog');
    let frame;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setVisible(!document.hidden && panel.dataset.animated === 'true'
        && Number(getComputedStyle(page).opacity) > .1));
    };
    const resize = new ResizeObserver(sync);
    resize.observe(page.closest('.cu-stage'));
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    motion.addEventListener('change', sync);
    dialog.addEventListener('scroll', sync, { passive: true });
    panel.addEventListener('transitionend', sync);
    document.addEventListener('visibilitychange', sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      motion.removeEventListener('change', sync);
      dialog.removeEventListener('scroll', sync);
      panel.removeEventListener('transitionend', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  useEffect(() => {
    const video = clip.current;
    if (visible && !userPaused.current) video.play().catch(() => setPlaying(false));
    return () => video.pause();
  }, [visible]);

  function togglePlayback() {
    const video = clip.current;
    userPaused.current = !video.paused;
    if (userPaused.current) video.pause();
    else video.play().catch(() => setPlaying(false));
  }

  return <div className="cu-page cu-video">
    <video ref={clip} src={curioClip} poster={curioCover} preload="none" muted loop playsInline
      aria-hidden="true" onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onTimeUpdate={({ currentTarget }) => {
        const { currentTime, duration } = currentTarget;
        if (duration) {
          const style = currentTarget.parentElement.style;
          style.setProperty('--time', currentTime / duration);
          style.setProperty('--tick', currentTime < .3 ? '0s' : '.24s');
        }
      }} />
    <span className="cu-copy" aria-hidden="true"><LinkIcon />Copy link</span>
    {visible && <button className="cu-playback" type="button" aria-label={playing ? 'Pause work log video' : 'Play work log video'}
      onClick={togglePlayback}>
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d={playing ? 'M4 2h4v16H4zM12 2h4v16h-4z' : 'M4 2L18 10L4 18Z'} />
      </svg>
    </button>}
    <span className="cu-progress" aria-hidden="true" />
  </div>;
}

function Capture({ src }) {
  return <div className="cu-page cu-capture">
    <img src={src} alt="" />
    <span className="cu-paste"><img src={curioCover} alt="" />instagram.com/reel/…</span>
    <span className="cu-tap" />
    <span className="cu-saved">✓ &nbsp; Saved to Curio</span>
  </div>;
}

// Excerpt from the work-log video in Curio's processed example.
function Transcript() {
  return <div className="cu-page cu-transcript">
    <div className="cu-thumbnail"><img src={curioCover} alt="" /></div>
    <div className="cu-label">From the video</div>
    <div className="cu-quote">“Write down the <mark>decision</mark>, the <mark>outcome</mark>, and <mark>one lesson</mark> while the context is still fresh.”</div>
  </div>;
}

function Research() {
  return <div className="cu-page cu-research">
    <div className="cu-label"><LinkIcon /> Research note</div>
    <div className="cu-title">What happens to all those notes?</div>
    <div className="cu-excerpt">Keep a <em>brag document</em> so you can recall months of work without digging through old tickets.</div>
    <div className="cu-byline"><strong>Julia Evans</strong>Get your work recognized: write a brag document</div>
  </div>;
}

function Guide({ library }) {
  return <div className="cu-page cu-guide" style={{ '--tile-image': 'url("' + library.src + '")' }}>
    <div className="cu-label"><img src={curioCover} alt="" /> Your three-line work log</div>
    <div className="cu-title">Document outcomes while context is fresh</div>
    <div className="cu-prompts">
      <span>What did you decide?</span>
      <span>What changed?</span>
      <span>What did you learn?</span>
    </div>
    <div className="cu-followup"><strong>Before your next review</strong>
      Share your wins with your manager.
      <small>Source · Julia Evans</small>
    </div>
  </div>;
}

function Library({ library, resource }) {
  return <>
    <div className="cu-page cu-library">
      <div className="cu-library-scroll">
        <img src={library.src} alt="" />
        <div className="cu-destination">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m5 12 4 4 10-10" />
          </svg>
        </div>
      </div>
    </div>
    <div className="cu-page cu-resource"><img src={resource.src} alt="" /></div>
  </>;
}

export function CurioGuide({ screens }) {
  const [capture, resource, library] = screens;
  return <div className="cu-scene" role="group" aria-label="Curio turns a work log video into three prompts about a decision, its outcome and one lesson. A separate reading by Julia Evans suggests sharing wins before a review. The guide, Document outcomes while context is fresh, lands in the Curio Library.">
    <div className="cu-stage">
      <div className="cu-headings" aria-hidden="true">
        <span>A video worth saving</span>
        <span>Save the link in Curio</span>
        <span>Find the key idea</span>
        <span>Bring in another source</span>
        <span>Your guide is ready</span>
        <span>Saving to your Library</span>
        <span>Saved to your Curio Library</span>
      </div>
      <div className="cu-stack">
        <Video />
        <div aria-hidden="true">
          <Capture src={capture.src} />
          <span className="cu-link"><LinkIcon />Link copied</span>
          <Transcript />
          <Research />
          <Library library={library} resource={resource} />
          <Guide library={library} />
        </div>
      </div>
      <div className="cu-hint" aria-hidden="true">Scroll to save the video ↓</div>
    </div>
  </div>;
}
