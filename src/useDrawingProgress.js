import { useLayoutEffect, useState } from 'react';

const clamp = (n) => Math.max(0, Math.min(1, n));
export function portion(t, start, end) {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
}

// Start with a pile of prints. Reveal the tickets as the photos fan out,
// then trace the route in the space the NYC photos have cleared.
export function albumProgress({ top, height }, captionTop, viewport, order) {
  const visible = viewport - top;
  const start = Math.min(height * .38, viewport * .29);
  const open = Math.min(height * .96, viewport * .82);
  const draw = start + (open - start) * (order === 'first' ? .48 : .74);
  // Finish by the first line of the caption, even on a tall screen where
  // the whole spread fits well before the collage reaches the top.
  const finish = Math.min(captionTop - top, viewport);
  return {
    cue: portion(visible, -60, start),
    fan: clamp((visible - start) / (open - start)),
    ink: clamp((visible - draw) / (finish - draw)),
  };
}

export function useDrawingProgress(stage, order) {
  const [progress, setProgress] = useState(1);
  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const collage = stage.current;
    const caption = collage.closest('.community-story').querySelector('.community-caption');
    const stacked = window.matchMedia('(max-width: 760px)');
    const cue = order === 'first' && document.getElementById('memories-title');
    let frame;
    let lastFan;
    let lastCue;
    function measure() {
      const { cue: line, fan, ink } = albumProgress(
        collage.getBoundingClientRect(), caption.getBoundingClientRect().top, window.innerHeight, order,
      );
      if (cue && line !== lastCue) {
        cue.style.setProperty('--cue', 1 - line);
        lastCue = line;
      }
      if (fan !== lastFan) {
        // On a wide spread the two sets of prints leave one shared pile
        // before the individual photos fan out and reveal the drawings.
        collage.style.setProperty('--pile', 1 - portion(fan, 0, .74));
        collage.style.setProperty('--stack', 1 - portion(fan, stacked.matches ? 0 : .22, 1));
        lastFan = fan;
      }
      return ink;
    }

    let current;
    let previousTime;
    function draw(time) {
      frame = 0;
      const target = measure();
      // Ease wheel steps by elapsed time so a slow frame rate doesn't
      // leave the last pins trailing behind the reader.
      const elapsed = previousTime === undefined ? 1000 / 60 : time - previousTime;
      current = target + (current - target) * Math.exp(-elapsed / 42);
      if (Math.abs(target - current) < .001) current = target;
      previousTime = current === target ? undefined : time;
      setProgress(current);
      if (current !== target) schedule();
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function stop() {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function updateMotion() {
      stop();
      previousTime = undefined;
      lastFan = lastCue = undefined;
      current = motion.matches ? 1 : measure();
      if (motion.matches) {
        collage.style.removeProperty('--stack');
        collage.style.removeProperty('--pile');
        if (cue) cue.style.removeProperty('--cue');
      }
      setProgress(current);
      if (!motion.matches) {
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);
      }
    }
    updateMotion();
    motion.addEventListener('change', updateMotion);
    stacked.addEventListener('change', updateMotion);
    return () => {
      stop();
      motion.removeEventListener('change', updateMotion);
      stacked.removeEventListener('change', updateMotion);
    };
  }, [stage, order]);
  return progress;
}
