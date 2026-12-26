import React, { useLayoutEffect, useRef } from 'react';

const clamp = value => Math.min(1, Math.max(0, value));

// Each drawing follows its own position, even when the two notes stack.
// Finish before the drawing reaches the middle of the reading area.
function useReadingProgress(draw) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const node = ref.current;
    const nav = document.querySelector('.site-header');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, lastTime, progress;
    function measure() {
      const available = Math.max(1, window.innerHeight - nav.offsetHeight);
      const top = node.getBoundingClientRect().top;
      return reduced.matches ? 1 : clamp(((window.innerHeight - top) / available - .07) / .42);
    }
    // Smooth discrete wheel ticks without creating a timed playback loop.
    function update(time) {
      frame = 0;
      const target = measure();
      if (target === progress) return;
      const elapsed = lastTime === undefined ? 16 : time - lastTime;
      progress = target + (progress - target) * Math.exp(-elapsed / 52);
      if (reduced.matches || Math.abs(progress - target) < .001) progress = target;
      draw(node, progress);
      lastTime = progress === target ? undefined : time;
      if (progress !== target) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(node.closest('.community-page'));
    observer.observe(nav);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    progress = measure();
    draw(node, progress);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
      cancelAnimationFrame(frame);
    };
  }, [draw]);
  return ref;
}

function drawSequence(node, progress) {
  node.style.setProperty('--read', progress);
}

export function CohortPlan() {
  const ref = useReadingProgress(drawSequence);
  return (
    <figure className="cohort-plan" ref={ref} aria-label="Founding cohort">
      <div><strong>26</strong>applications<br />I reviewed</div>
      <svg aria-hidden="true" viewBox="0 0 48 26">
        <path pathLength="1" d="M2 8Q20 24 44 8M33 5L45 8L39 19" />
      </svg>
      <div><strong>8</strong>cohort<br />spots</div>
      <svg aria-hidden="true" viewBox="0 0 48 26">
        <path pathLength="1" d="M2 15Q21 2 44 14M35 4L45 14L33 19" />
      </svg>
      <div><strong>60<small>-day</small></strong>mentoring<br />plan</div>
    </figure>
  );
}

function deliver(node, progress) {
  const trail = node.querySelector('.mail-trail');
  const plane = node.querySelector('.mail-plane');
  // Sample one curve for the ink, the position and the direction of flight.
  const distance = clamp(progress / .76) * trail.getTotalLength();
  const point = trail.getPointAtLength(distance);
  const before = trail.getPointAtLength(distance - 2);
  const after = trail.getPointAtLength(distance + 2);
  const angle = Math.atan2(after.y - before.y, after.x - before.x) * 180 / Math.PI;
  plane.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle + 21})`);
  trail.style.strokeDashoffset = 1 - clamp(progress / .76);
  node.style.setProperty('--read', progress);
}

export function AlertDelivery({ onOpen }) {
  const ref = useReadingProgress(deliver);
  return (
    <button type="button" className="alert-delivery" ref={ref} aria-haspopup="dialog" onClick={onOpen}>
      <span className="alert-slip">
        <span>View sample email <span aria-hidden="true">↗</span></span>
        <strong>First Play is now open</strong>
      </span>
      <svg viewBox="0 0 360 80" fill="none" stroke="#504355" strokeWidth="1.8"
        strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
        <g className="mail-flight">
          <path className="mail-trail" pathLength="1" stroke="#b16a45" strokeDasharray="1"
            d="M30 51C99 67 151 11 180 20C213 30 183 65 163 55C141 44 199 17 253 29Q278 34 314 42" />
          <g className="mail-plane">
            <g className="mail-fold">
              <path fill="#94cabf" d="M-28 -4L26 -22L5 17L-6 7L-14 17L-13 3Z" />
              <path fill="#fffbe7" d="M-28 -4L26 -22L-13 3ZM-7 4L26 -22L5 17Z" />
              <path fill="#60a59d" d="M-14 17L-7 4L-2 10Z" />
            </g>
          </g>
        </g>
        <g className="mail-envelope">
          <g transform="rotate(6 315 43)">
            <path fill="#8fc4b9" d="M286 35L313 14Q316 12 319 14L344 35V68H286Z" />
            <g className="mail-letter">
              <path fill="#fffced" d="M293 18H337V60H293Z" />
              <path stroke="#ac705e" d="M300 26H321M300 33H329M300 40H315" />
            </g>
            <path fill="#bae2d5" d="M286 35L315 55L344 35V68H286Z" />
            <path fill="#d1eddf" d="M286 68L315 48L344 68Z" />
            <circle cx="315" cy="52" r="7.5" fill="#ffca75" />
            <path d="M312 52L314 54L319 49" />
          </g>
          <path d="M341 19L348 13M346 25L355 23" stroke="#b16a45" />
        </g>
      </svg>
    </button>
  );
}
