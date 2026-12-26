// Only the photos turn. Captions, links and the native horizontal rail stay in place.
const frames = [
  'community/conference-anitab', 'project-previews/tandem-cafe', 'community/summer-hub-facilitation',
  'community/conference-cohort', 'project-previews/beamcash', 'speaking/workshop',
  'community/summer-hub-group', 'community/conference-leadership', 'speaking/albany',
];

function smoothStep(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

// Project each frame onto the same cylinder, then flatten the arc as the last
// images line up with the real thumbnails. The browser interpolates these paths.
function curvePath(index, count, step, height, mobile) {
  return Array.from({ length: 111 }, (_, i) => {
    const t = i / 110;
    const progress = t * (1.34 + .32 * t - .66 * t * t);
    const remaining = count * (1 - progress);
    const offset = index - count + remaining - (mobile ? 0 : 1);
    const curve = smoothStep(remaining / (mobile ? 1.3 : 2.25));
    const unit = (mobile ? .88 : .56) * curve;
    const angle = offset * unit;
    const turn = Math.max(-1.56, Math.min(1.56, angle));
    const radius = unit < .0001 ? 0 : step / (2 * Math.tan(unit / 2));
    const x = radius ? radius * Math.sin(turn) : offset * step;
    const y = mobile ? 0 : curve * height * .07 * Math.sin(turn) ** 2;
    const z = radius * (Math.cos(turn) - 1);
    return {
      transform: `translate3d(${x}px,${y}px,${z}px) rotateY(${turn}rad)`,
      opacity: 1 - smoothStep((Math.abs(angle) - 1.14) / .32),
    };
  });
}

function prepareCurve(track, row, photos, rows, signal, finish) {
  const mobile = rows > 1;
  const duration = mobile ? 3800 : 4450;
  const count = Math.floor(photos.length / rows);
  const slots = [...row.querySelectorAll('.inspect')].slice(0, mobile ? rows : 4);
  const bounds = track.getBoundingClientRect();
  const stage = row.getBoundingClientRect();
  const boxes = slots.map(slot => slot.getBoundingClientRect());
  const { width, height } = boxes[0];
  const gap = mobile ? Math.max(4, width * .055) : parseFloat(getComputedStyle(row).columnGap);
  const step = width + gap;
  const paths = Array.from({ length: count + (mobile ? 1 : slots.length) },
    (_, i) => curvePath(i, count, step, height, mobile));
  const finalImages = slots.map(slot => slot.querySelector('img'));
  const crops = finalImages.map(img => getComputedStyle(img).objectPosition);
  const overlay = document.createElement('div');
  overlay.className = 'work-frames';
  overlay.setAttribute('aria-hidden', 'true');
  const animations = [];
  function animate(element, frames, length, delay = 0) {
    const animation = element.animate(frames, { duration: length, delay, fill: 'both' });
    animation.pause();
    animation.currentTime = 0;
    animations.push(animation);
    return animation;
  }

  // Desktop has a continuous strip. Each phone row gets a clipped copy of
  // the same motion, sized to its thumbnail so it cannot reach the text.
  for (let j = 0; j < rows; j++) {
    const box = boxes[j];
    const center = mobile ? box.width / 2 : stage.left - bounds.left + stage.width / 2;
    const inset = mobile ? 0 : 3;
    const strip = document.createElement('div');
    strip.className = 'work-curve';
    Object.assign(strip.style, {
      left: mobile ? box.left - bounds.left + 'px' : '0',
      top: box.top - bounds.top - inset + 'px',
      width: mobile ? box.width + 'px' : '100%',
      height: box.height + 2 * inset + 'px',
      perspective: step * (mobile ? 3.6 : 6.1) + 'px',
      perspectiveOrigin: center + 'px 50%',
    });
    overlay.append(strip);
    paths.forEach((path, i) => {
      const frame = document.createElement('div');
      frame.className = 'work-curve-frame';
      Object.assign(frame.style, {
        left: center - box.width / 2 + 'px', top: inset + 'px',
        width: box.width + 'px', height: box.height + 'px',
      });
      const index = mobile ? j : i - count;
      const image = i < count ? photos[i * rows + j] : finalImages[index].cloneNode(false);
      if (i >= count) image.style.objectPosition = crops[index];
      else if (image === photos[8]) image.style.objectPosition = 'left center';
      frame.append(image);
      strip.append(frame);
      animate(frame, path, duration);
    });
  }
  track.append(overlay);
  for (const slot of slots) {
    animate(slot, [{ opacity: 0 }, { opacity: 1 }], 120, duration - 120);
  }
  animate(overlay, [{ opacity: 1 }, { opacity: 0 }], 65, duration - 65).onfinish = finish;
  signal.addEventListener('abort', () => {
    animations.forEach(animation => animation.cancel());
    overlay.remove();
  }, { once: true });
  return () => {
    const start = document.timeline.currentTime;
    animations.forEach(animation => { animation.startTime = start; });
  };
}

export function playWorkReel(work) {
  const rail = work.querySelector('.print-clip');
  const viewport = work.querySelector('.work-window');
  const track = work.querySelector('.work-track');
  const row = work.querySelector('.creator-spread');
  const first = row.querySelector('figure');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const still = () => preference.matches || document.documentElement.hasAttribute('data-still');
  if (!track.animate || still() || !window.IntersectionObserver || rail.scrollLeft || navigator.connection?.saveData) return;

  const events = new AbortController();
  const { signal } = events;
  let entry, loading, sizeWatcher;

  function finish() {
    if (signal.aborted) return;
    events.abort();
    entry?.disconnect();
    loading?.disconnect();
    sizeWatcher?.disconnect();
  }

  // Never leave the controls waiting on the entrance, even on a deep link.
  work.addEventListener('focusin', event => {
    if (event.target !== work) finish();
  }, { capture: true, signal });
  work.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' || event.target.closest('button, a')) finish();
  }, { capture: true, signal });
  work.addEventListener('click', finish, { capture: true, signal });
  work.addEventListener('keydown', event => {
    if (['ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Tab'].includes(event.key)) finish();
  }, { capture: true, signal });
  rail.addEventListener('scroll', finish, { passive: true, signal });
  preference.addEventListener('change', finish, { signal });
  window.addEventListener('contentmotion', event => { if (!event.detail) finish(); }, { signal });

  async function prepare() {
    loading.disconnect();
    const started = performance.now();
    const photos = await Promise.all(frames.map(async path => {
      const image = new Image();
      image.alt = '';
      image.decoding = 'async';
      image.fetchPriority = 'low';
      image.src = '/assets/' + path + '.webp';
      try {
        await image.decode();
        return image;
      } catch {
        return null;
      }
    }));
    if (signal.aborted) return;
    const images = photos.filter(Boolean);
    const late = performance.now() - started > 450 && viewport.getBoundingClientRect().top < innerHeight - 35;
    if (images.length < 6 || still() || rail.scrollLeft || late) {
      finish();
      return;
    }

    const style = getComputedStyle(row);
    const rows = Number(style.getPropertyValue('--rows'));
    const height = rows === 1 ? first.offsetHeight : row.offsetHeight;
    if (!first.offsetWidth || !height) return finish();
    const start = prepareCurve(track, row, images, rows, signal, finish);

    const initialWidth = viewport.clientWidth;
    sizeWatcher = new ResizeObserver(() => {
      if (viewport.clientWidth !== initialWidth || (rows === 1 ? first : row).offsetHeight !== height) finish();
    });
    sizeWatcher.observe(viewport);
    sizeWatcher.observe(rows === 1 ? first : row);

    // Wait until the pictures reach the middle of the usable screen. The title
    // and captions are already readable by then, even with the wrapped mobile nav.
    const navHeight = document.querySelector('.site-header')?.offsetHeight || 0;
    const inset = Math.round(Math.max(0, innerHeight - navHeight) * .54);
    entry = new IntersectionObserver(([item]) => {
      if (!item.isIntersecting || signal.aborted) return;
      entry.disconnect();
      if (still() || item.boundingClientRect.bottom < 100) return finish();
      start();
    }, { rootMargin: '0px 0px -' + inset + 'px 0px' });
    entry.observe(row);
  }

  loading = new IntersectionObserver(([item]) => {
    if (item.isIntersecting && !signal.aborted) prepare();
  }, { rootMargin: '0px 0px 1200px 0px' });
  loading.observe(viewport);
  return finish;
}

// Horizontal navigation is always opt-in. No wheel or vertical scroll handler.
export function mountWorkGallery(work) {
  const events = new AbortController();
  const { signal } = events;
  const rail = work.querySelector('.print-clip');
  const viewport = work.querySelector('.work-window');
  const spread = rail.querySelector('.creator-spread');
  const posts = [...spread.querySelectorAll('.creator-sample')];
  const [prev, next] = work.querySelectorAll('.print-controls button');
  const thumb = work.querySelector('.print-bar i');
  const count = work.querySelector('.print-counter');
  const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
  let cols, rows, steps, stride, drag, frame, ignoreClickUntil = 0;

  function draw() {
    frame = 0;
    const offset = Math.min(steps, Math.max(0, rail.scrollLeft / stride));
    const start = Math.round(offset) * rows;
    const end = Math.min(start + cols * rows, posts.length);
    const range = (1 + start) + (end === start + 1 ? '' : '–' + end) + ' / ' + posts.length;
    if (count.textContent !== range) count.textContent = range;
    thumb.style.transform = 'translateX(' + (offset * 100 / cols) + '%)';
    rail.toggleAttribute('data-end', offset >= steps - .004);
    posts.forEach((post, i) => {
      post.toggleAttribute('data-peek', Math.floor(i / rows) - offset > cols - .075);
    });
    prev.setAttribute('aria-disabled', String(rail.scrollLeft <= 1));
    next.setAttribute('aria-disabled', String(rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 1));
  }

  function measure() {
    const heading = work.querySelector('.creator-selection-heading').getBoundingClientRect();
    const gutter = Math.max(0, work.getBoundingClientRect().right - heading.right);
    viewport.style.setProperty('--outer', gutter + 'px');
    work.style.setProperty('--nav-top', document.querySelector('.site-header').offsetHeight + 'px');
    const css = getComputedStyle(spread);
    rows = Number(css.getPropertyValue('--rows'));
    cols = Number(css.getPropertyValue('--cols'));
    steps = Math.ceil(posts.length / rows) - cols;
    stride = (spread.getBoundingClientRect().width + parseFloat(css.columnGap)) / cols;
    posts.forEach((post, i) => post.toggleAttribute('data-last', Math.floor(i / rows) === steps + cols - 1));
    draw();
  }

  function reveal(column, animate = true) {
    const still = pref.matches || document.documentElement.hasAttribute('data-still');
    rail.scrollTo({
      left: Math.round(Math.max(0, Math.min(steps, column)) * stride),
      behavior: animate && !still ? 'smooth' : 'instant',
    });
  }
  const step = n => reveal(Math.round(rail.scrollLeft / stride) + n);
  prev.addEventListener('click', () => step(-1), { signal });
  next.addEventListener('click', () => step(1), { signal });
  rail.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true, signal });

  // Tab through the actual posts in order, keeping the focused one fully in view.
  spread.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    const col = Math.floor(posts.indexOf(event.target.closest('article')) / rows);
    const current = rail.scrollLeft / stride;
    if (col < current - .01) reveal(col, false);
    else if (col > current + cols - 1 + .01) reveal(col - cols + 1, false);
  }, { signal });

  work.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    const pos = posts.indexOf(event.target.closest('article'));
    event.preventDefault();
    if (pos < 0) return step(direction);
    const col = Math.floor(pos / rows) + direction;
    if (col < 0 || col >= steps + cols) return;
    const target = posts[Math.min(posts.length - 1, col * rows + pos % rows)];
    target.querySelector(event.target.closest('a') ? 'a' : 'button').focus({ preventScroll: true });
  }, { signal });

  // The narrow visible edge reveals the next post instead of opening the reader.
  rail.addEventListener('mousedown', event => {
    if (event.target.closest('[data-peek]')) event.preventDefault();
  }, { signal });
  rail.addEventListener('click', event => {
    if (!event.detail) return;
    const dragged = performance.now() < ignoreClickUntil;
    if (!dragged && !event.target.closest('[data-peek]')) return;
    event.preventDefault();
    event.stopPropagation();
    if (!dragged) step(1);
  }, { signal, capture: true });

  // Leave touch and trackpad scrolling native. Only desktop mice need dragging.
  rail.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || !event.target.closest('.inspect')) return;
    drag = { x: event.clientX, from: rail.scrollLeft, id: event.pointerId };
  }, { signal });
  rail.addEventListener('pointermove', event => {
    if (drag?.id !== event.pointerId || !event.buttons) return;
    const dx = drag.x - event.clientX;
    if (!drag.active) {
      if (Math.abs(dx) < 7) return;
      drag.active = true;
      rail.setPointerCapture(event.pointerId);
      rail.classList.add('dragging');
    }
    rail.scrollLeft = drag.from + dx;
  }, { signal });
  function endDrag(event) {
    if (drag?.id !== event.pointerId) return;
    const { active, x, from } = drag;
    drag = null;
    if (!active) return;
    ignoreClickUntil = performance.now() + 280;
    const dx = x - event.clientX;
    const move = event.type === 'pointercancel' || Math.abs(dx) < 35
      ? 0 : Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / stride));
    reveal(Math.round(from / stride) + move);
    rail.classList.remove('dragging');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    rail.addEventListener(type, endDrag, { signal });
  }

  measure();
  const observer = new ResizeObserver(measure);
  observer.observe(work);
  observer.observe(spread);
  window.addEventListener('resize', measure, { signal });
  const stop = playWorkReel(work);
  return () => {
    events.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    stop?.();
  };
}
