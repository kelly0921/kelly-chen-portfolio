import React, { useRef, useState } from 'react';
import { communityStories } from './portfolioData';
import { PhotoViewer } from './PhotoViewer';
import { ConferenceKeepsakes } from './ConferenceKeepsakes';
import { SummerHubMap } from './SummerHubMap';
import { useDrawingProgress } from './useDrawingProgress';
import '@fontsource/caveat/latin-600.css';
import './community.css';
import './scrapbook.css';

const PhotoPrints = React.memo(function PhotoPrints({ album, selected, onSelect }) {
  return album.photos.map((item, index) => (
    <button
      key={item.file}
      type="button"
      className="collage-print"
      aria-label={'Enlarge photo — ' + item.caption}
      aria-haspopup="dialog"
      data-picked={selected === index || undefined}
      onClick={() => onSelect(index)}
    >
      <span>
        <img src={'/assets/community/' + item.file + '.webp'} alt={item.alt} loading="lazy" />
      </span>
    </button>
  ));
});

function PhotoCollage({ album }) {
  const stage = useRef(null);
  const [selected, setSelected] = useState(null);
  const progress = useDrawingProgress(stage, album.meetups ? 'second' : 'first');

  return (
    <>
      <div className="photo-collage" ref={stage} role="group" aria-label={album.album}>
        {album.id === 'lehigh-loop' && <ConferenceKeepsakes progress={progress} />}
        {album.meetups && <SummerHubMap meetups={album.meetups} progress={progress} />}
        <PhotoPrints album={album} selected={selected} onSelect={setSelected} />
      </div>
      {selected !== null && (
        <PhotoViewer album={album} collage={stage} selected={selected} onSelect={setSelected} />
      )}
    </>
  );
}

export function CommunityStories() {
  return (
    <section className="section-shell community-stories" aria-labelledby="memories-title">
      <h2 id="memories-title">Where the idea began
        <svg viewBox="0 0 110 65" aria-hidden="true" fill="none" stroke="currentColor"
          strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M4 20C34 34 63 13 51 6C36 -3 27 40 98 52L84 40L98 52L79 57" />
        </svg>
      </h2>
      {communityStories.map((album) => (
        <article
          id={album.id}
          key={album.id}
          className="community-story"
          tabIndex={-1}
          aria-labelledby={album.id + '-title'}
        >
          <PhotoCollage album={album} />
          <div className="community-story-copy">
            <h3 id={album.id + '-title'}>{album.title}</h3>
            <p className="community-credit">
              {album.role} · {album.dates}
            </p>
          </div>
          <p className="community-caption">
            {album.caption.map(part => typeof part === 'string'
              ? part
              : <strong key={part.stat}>{part.stat}</strong>)}
          </p>
        </article>
      ))}
    </section>
  );
}
