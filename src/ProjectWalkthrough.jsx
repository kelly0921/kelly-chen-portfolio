import React, { useLayoutEffect, useRef } from 'react';
import './project-walkthrough.css';

// Only the walkthrough stays pinned. The original images follow it in the
// dialog's native scroll, and reduced motion skips the extra distance.
export function ProjectWalkthrough({ children, context, distance = 1 }) {
  const track = useRef(null);
  const panel = useRef(null);
  useLayoutEffect(() => {
    const viewer = track.current.closest('dialog');
    const header = viewer.querySelector('.project-viewer-heading');
    const scene = panel.current;
    const diagram = scene.firstElementChild;
    const root = track.current;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let travel = 0;
    let start = 0;
    let previous;
    let frame = 0;

    function paint() {
      frame = 0;
      const progress = travel ? Math.min(1, Math.max(0, (viewer.scrollTop - start) / travel)) : 1;
      if (progress === previous) return;
      previous = progress;
      scene.style.setProperty('--walkthrough-progress', progress);
    }

    function measure() {
      if (!viewer.open) return;
      const available = viewer.clientHeight - header.offsetHeight;
      viewer.style.setProperty('--walkthrough-room', available + 'px');
      // On small screens let the title scroll away before pinning the visual.
      start = Math.max(0, diagram.offsetHeight - available);
      travel = motion.matches || available < 245 ? 0 : Math.round(Math.min(520, available * 0.74) * distance);
      root.style.setProperty('--walkthrough-travel', travel + 'px');
      scene.style.top = header.offsetHeight - start + 'px';
      scene.dataset.animated = Boolean(travel);
      paint();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    const observer = new ResizeObserver(measure);
    [viewer, header, scene, diagram].forEach(element => observer.observe(element));
    viewer.addEventListener('scroll', schedule, { passive: true });
    motion.addEventListener('change', measure);
    measure();
    return () => {
      observer.disconnect();
      viewer.removeEventListener('scroll', schedule);
      motion.removeEventListener('change', measure);
      cancelAnimationFrame(frame);
    };
  }, [distance]);

  return (
    <div className="walkthrough-track" ref={track}>
      <div className="walkthrough-panel" ref={panel}>
        {children}
        {context}
      </div>
    </div>
  );
}
