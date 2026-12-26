import React, { useLayoutEffect, useRef } from 'react';

const preview = photo => '/assets/community/' + photo.file + '.webp';
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Measure the actual print, including its current fan angle and hover lift.
// Both frames use the image center as their origin, independent of the caption.
function printPose(thumbnail, sheet) {
  const small = thumbnail.getBoundingClientRect();
  const large = sheet.getBoundingClientRect();
  const paper = thumbnail.parentElement;
  const angle = [paper, paper.parentElement].reduce((sum, el) => {
    const transform = getComputedStyle(el).transform;
    if (transform === 'none') return sum;
    const matrix = new DOMMatrix(transform);
    return sum + Math.atan2(matrix.b, matrix.a);
  }, 0);
  // The browser reports the bounding box of the tilted image.
  const width = small.width / (Math.cos(angle) + Math.abs(Math.sin(angle)) * large.height / large.width);
  const x = small.left + small.width / 2 - large.left - large.width / 2;
  const y = small.top + small.height / 2 - large.top - large.height / 2;
  return `translate(${x}px, ${y}px) rotate(${angle}rad) scale(${width / large.width})`;
}

export function PhotoViewer({ album, collage, selected, onSelect }) {
  const dialog = useRef(null);
  const desk = useRef(null);
  const last = useRef(null);
  const drag = useRef(null);
  const { photos } = album;
  const count = photos.length;

  useLayoutEffect(() => {
    const modal = dialog.current;
    const sheets = desk.current.children;
    const sheet = sheets[selected];
    const first = last.current === null;
    const previous = last.current;
    last.current = selected;
    if (first) modal.showModal();
    if (reduced() || selected === previous) return;

    if (first) {
      const thumb = collage.current.querySelectorAll('.collage-print img')[selected];
      sheet.animate([{ transform: printPose(thumb, sheet) }, { transform: 'none' }],
        { duration: 450, easing: 'cubic-bezier(.18,.75,.22,1)' });
    } else {
      const distance = selected - previous;
      const direction = Math.sign(distance) * (Math.abs(distance) === count - 1 ? -1 : 1);
      const old = sheets[previous];
      // Keep adjacent paper edges apart even for prints of different widths.
      // A swipe has already moved the outgoing print part of the way.
      const gap = direction * ((old.offsetWidth + sheet.offsetWidth) / 2 + 36);
      const offset = old.style.transform ? new DOMMatrix(old.style.transform).e : 0;
      const timing = { duration: 360, easing: 'cubic-bezier(.25,.65,.27,1)' };
      const from = old.style.transform || 'none';
      for (const print of sheets) print.getAnimations().forEach(a => a.cancel());
      old.animate([
        { opacity: 1, transform: from },
        { opacity: 1, offset: .48 },
        { opacity: 0, transform: `translateX(${-gap}px) rotate(${-direction * 3}deg)` },
      ], timing);
      old.style.removeProperty('transform');
      sheet.animate([
        { opacity: 0, transform: `translateX(${gap + offset}px) rotate(${direction * 3}deg)` },
        { opacity: 1, offset: .28 },
        { opacity: 1, transform: 'none' },
      ], timing);
    }
  }, [collage, count, selected]);

  function step(delta) {
    if (!dialog.current.dataset.closing) onSelect((selected + delta + count) % count);
  }

  function close() {
    const modal = dialog.current;
    if (modal.dataset.closing) return;
    const thumbnail = collage.current.querySelectorAll('.collage-print img')[selected];
    const sheet = desk.current.children[selected];
    const finish = () => {
      modal.close();
      thumbnail.closest('button').focus({ preventScroll: true });
      onSelect(null);
    };
    if (reduced()) return finish();
    modal.dataset.closing = 'true';
    const from = getComputedStyle(sheet).transform;
    sheet.getAnimations().forEach(a => a.cancel());
    sheet.style.removeProperty('transform');
    const motion = sheet.animate([{ transform: from }, { transform: printPose(thumbnail, sheet) }],
      { duration: 350, easing: 'cubic-bezier(.45,0,.22,1)', fill: 'forwards' });
    motion.onfinish = finish;
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0 || dialog.current.dataset.closing) return;
    const sheet = event.target.closest('figure');
    if (!sheet) return;
    sheet.setPointerCapture(event.pointerId);
    drag.current = { sheet, x: event.clientX, pointer: event.pointerId };
  }

  function moveDrag(event) {
    if (event.pointerId !== drag.current?.pointer || reduced()) return;
    const { sheet, x } = drag.current;
    const delta = event.clientX - x;
    const travel = Math.sign(delta) * Math.min(Math.abs(delta) * .68, sheet.offsetWidth * .5);
    sheet.style.transform = `translateX(${travel}px) rotate(${travel * .012}deg)`;
  }

  function endDrag(event) {
    if (event.pointerId !== drag.current?.pointer) return;
    const { sheet, x } = drag.current;
    drag.current = null;
    const delta = event.clientX - x;
    if (event.type === 'pointerup' && Math.abs(delta) > 45) {
      step(delta < 0 ? 1 : -1);
    } else if (sheet.style.transform) {
      if (!reduced()) sheet.animate([{ transform: sheet.style.transform }, { transform: 'none' }], 180);
      sheet.style.removeProperty('transform');
    }
  }

  return (
    <dialog
      className="photo-lightbox"
      ref={dialog}
      aria-labelledby={album.id + '-zoom-title'}
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if (event.target === dialog.current || event.target === desk.current) close(); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
    >
      <header>
        <h2 id={album.id + '-zoom-title'}>{album.title}</h2>
        <button type="button" onClick={close}>Close <span aria-hidden="true">×</span></button>
      </header>
      <div className="photo-desk" ref={desk}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
        {photos.map((photo, i) => (
          <figure key={photo.file} aria-hidden={i !== selected}
            style={{ '--ratio': photo.ratio || 4 / 3 }}>
            <img draggable="false" alt={photo.alt} src={i === selected ? '/assets/community-' + photo.file + '.jpg' : preview(photo)}
              style={{ backgroundImage: 'url(' + preview(photo) + ')' }} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="photo-paging" role="group" aria-label="Album photos">
        <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>←</button>
        {photos.map((photo, i) => (
          <button key={photo.file} type="button" className="photo-choice"
            aria-label={`Photo ${i + 1} of ${count}. ${photo.caption}`}
            aria-current={i === selected ? 'true' : undefined}
            onClick={() => step(i - selected)}>
            <img alt="" src={preview(photo)} />
          </button>
        ))}
        <button type="button" aria-label="Next photo" onClick={() => step(1)}>→</button>
      </div>
      <span className="photo-announcement" role="status">{selected + 1} / {count}. {photos[selected].caption}</span>
    </dialog>
  );
}
