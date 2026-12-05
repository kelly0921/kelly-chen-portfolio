import React, { useEffect, useRef, useState } from 'react';
import { communityStories } from './portfolioData';

function AlbumPhoto({ photo, onOpen }) {
  return (
    <figure className="community-print">
      <button type="button" aria-haspopup="dialog" aria-label={'Enlarge photo: ' + photo.caption} onClick={onOpen}>
        <img src={'/assets/community/' + photo.file + '.webp'} alt={photo.alt} loading="lazy" />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );
}

function AlbumStrip({ album, onOpen }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);
  const last = album.photos.length - 1;
  const trackId = album.id + '-photos';

  function moveTo(index, focusPhoto = false) {
    const strip = track.current;
    const frame = strip.children[index];
    if (!frame) return;
    strip.scrollTo({ left: frame.offsetLeft - strip.firstElementChild.offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    if (focusPhoto) frame.querySelector('button').focus({ preventScroll: true });
  }

  return <>
    <div ref={track} id={trackId} className="community-contact-sheet"
      onScroll={({ currentTarget: strip }) => {
        const width = strip.children[1]?.offsetLeft - strip.children[0].offsetLeft;
        if (width > 0) setCurrent(Math.min(last, Math.max(0, Math.round(strip.scrollLeft / width))));
      }}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const index = Array.from(track.current.children).indexOf(event.target.closest('figure'));
        moveTo(index + (event.key === 'ArrowRight' ? 1 : -1), true);
      }}>
      {album.photos.map((photo, i) => <AlbumPhoto key={photo.file} photo={photo} onOpen={e => onOpen(album, i, e)} />)}
    </div>
    <div className="album-paging">
      <span aria-live="polite">Photo {current + 1} of {album.photos.length}</span>
      <button type="button" aria-controls={trackId} aria-label="Previous photo" disabled={!current} onClick={() => moveTo(current - 1)}>←</button>
      <button type="button" aria-controls={trackId} aria-label="Next photo" disabled={current === last} onClick={() => moveTo(current + 1)}>→</button>
    </div>
  </>;
}

function AlbumViewer({ album, initialIndex, onClose }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(initialIndex);
  const photo = album.photos[index];

  useEffect(() => { ref.current.showModal(); }, []);

  function step(delta) {
    setIndex(current => (current + delta + album.photos.length) % album.photos.length);
  }

  return (
    <dialog className="community-viewer" ref={ref} aria-labelledby="community-album-title" onClose={onClose}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          step(event.key === 'ArrowLeft' ? -1 : 1);
        }
      }}>
      <header>
        <h2 id="community-album-title">{album.title}</h2>
        <button type="button" onClick={() => ref.current.close()} aria-label="Close photo album">Close</button>
      </header>
      <figure aria-live="polite" aria-atomic="true">
        <img key={photo.file} width="1280" height="960" alt={photo.alt} src={'/assets/community-' + photo.file + '.jpg'}
          style={{ backgroundImage: 'url(/assets/community/' + photo.file + '.webp)' }} />
        <figcaption>{photo.caption}</figcaption>
      </figure>
      <footer>
        <button type="button" aria-label="Previous photo" onClick={() => step(-1)}>← Previous</button>
        <span>{index + 1} / {album.photos.length}</span>
        <button type="button" aria-label="Next photo" onClick={() => step(1)}>Next →</button>
      </footer>
    </dialog>
  );
}

export function CommunityStories() {
  const [viewer, setViewer] = useState(null);
  const trigger = useRef(null);

  function open(album, index, event) {
    trigger.current = event.currentTarget;
    setViewer({ album, index });
  }
  return (
    <section className="section-shell community-stories" aria-label="Campus and city stories">
      {communityStories.map(album => (
        <article id={album.id} key={album.id} className="community-story" tabIndex={-1} aria-labelledby={album.id + '-title'}>
          <div className="community-story-copy">
            <h2 id={album.id + '-title'}>{album.title}</h2>
            <p className="community-credit">{album.role} · {album.dates}</p>
            <p>{album.introduction}</p>
            {album.leadership && <p>{album.leadership}</p>}
          </div>
          <details className="community-album">
            <summary aria-labelledby={album.id + '-title ' + album.id + '-cover'}>
              <span className="album-prints" aria-hidden="true">
                <img className="album-main-print" src={'/assets/community/' + album.photos[0].file + '.webp'} alt="" loading="lazy" />
                <img className="album-inset-print" src={'/assets/community/' + album.photos[1].file + '.webp'} alt="" loading="lazy" />
                <img className="album-alternate-print" src={'/assets/community/' + album.photos[2].file + '.webp'} alt="" loading="lazy" />
              </span>
              <span className="album-cover-label" id={album.id + '-cover'}>
                <span className="album-open-label">Open album</span>
                <span className="album-close-label">Close album</span>
                <span>{album.photos.length} photos</span>
              </span>
            </summary>
            <div className="album-pages">
              <h3>{album.album}</h3>
              <AlbumStrip album={album} onOpen={open} />
              <p>{album.story}</p>
            </div>
          </details>
        </article>
      ))}
      {viewer && <AlbumViewer album={viewer.album} initialIndex={viewer.index} onClose={() => {
        setViewer(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </section>
  );
}
