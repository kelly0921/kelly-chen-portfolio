import React, { useLayoutEffect, useRef } from 'react';
import { communityExperiences } from './portfolioData';
import './gathering-sketch.css';

// The captions carry the meaning, so the sketches stay out of the tab
// order and reading order.
function CareerCrossroads() {
  return (
    <>
      <g transform="rotate(-3 40 78)">
        <path d="M23 96V44L51 38V96Z" fill="#c4d7d2" />
        <path d="M51 38L60 45V96H51Z" fill="#77a9a0" />
        <path d="M32 54V57M42 52V55M32 65V68M42 63V66M42 74V77" strokeWidth="3.6" />
        <path d="M12 95V69L30 66V95Z" fill="#eda472" />
        <path d="M18 77H24M18 85H24" />
        <path d="M36 96V84H46V96" fill="#fff1ba" />
      </g>
      <g transform="translate(3 0) rotate(3 165 80)">
        <path d="M145 65H185V95H145Z" fill="#ffdf9e" />
        <path d="M151 95V77H161V95M167 77H179V87H167Z" fill="#a8c6b6" />
        <path d="M147 54H183L190 67Q185 76 180 69Q175 76 170 69Q165 76 160 69Q155 76 150 69Q145 76 140 67Z" fill="#fff6d5" />
        <path d="M147 54H155L150 69Q145 76 140 67ZM162 54H168L170 69Q165 76 160 69ZM175 54H183L190 67Q185 76 180 69Z" fill="#df7960" strokeWidth="2" />
      </g>
      <g transform="translate(-2 0) rotate(4 100 67)">
        <path d="M95 97L94 11Q94 5 100 5Q106 5 106 11L107 97Z" fill="#d59663" />
        <path d="M74 16L119 14L120 38L74 40L58 29Z" fill="#ffcf78" />
        <path d="M79 45H121L135 57L122 69H79Z" fill="#95c8b5" />
        <g strokeWidth="3">
          <path className="sketch-draw" pathLength="1" d="M108 26L76 28M82 22L75 28L82 34" />
          <path className="sketch-branch" pathLength="1" d="M90 57H118M112 51L119 57L112 63" />
        </g>
      </g>
      <path d="M9 96Q58 94 78 96M115 96Q156 94 193 96" />
      <path className="sketch-reply" d="M137 28L145 21M145 36L157 34" stroke="#b87742" />
    </>
  );
}

function Prototype() {
  return (
    <>
      <g transform="rotate(3 92 70)">
        <path d="M35 81L31 21Q30 15 37 15H144Q152 15 151 23L146 81Z" fill="#b2705c" />
        <path d="M41 74L38 22H144L140 74Z" fill="#3b3749" />
        <path d="M35 81H146L165 96Q167 102 161 103H18Q12 102 15 96Z" fill="#db9a72" />
        <path d="M16 96H165L146 81H35Z" fill="#ffdeb1" />
        <path d="M44 86H137M38 90H142" strokeWidth="2.8" stroke="#90585a" strokeDasharray="4 4" />
        <path d="M77 99H102" stroke="#93504c" />
        <g strokeWidth="2.6">
          <path className="sketch-draw" pathLength="1" d="M48 31H71M52 46H61M67 46H76M48 62H56" stroke="#fab974" />
          <path className="sketch-draw" pathLength="1" d="M52 39H66M71 39H78M58 54H71" stroke="#bcdfc9" />
          <path className="sketch-draw" pathLength="1" d="M98 37V48Q98 52 103 52H126V36M115 52V63" stroke="#f9e7c6" />
          <path d="M91 30H105V40H91ZM120 30H133V40H120Z" fill="#bde1cc" stroke="none" />
          <circle className="sketch-reply" cx="115" cy="63" r="5" fill="#ffc071" stroke="none" />
        </g>
      </g>
      <path d="M153 89C186 111 190 85 179 77" stroke="#855450" />
      <g transform="translate(166 62) rotate(-6)">
        <path d="M-18 -9V18C-18 28 18 28 18 18V-9Z" fill="#97c0ad" />
        <path d="M-18 0C-18 10 18 10 18 0V10C18 20 -18 20 -18 10Z" fill="#f7c379" />
        <ellipse cy="-9" rx="18" ry="6.5" fill="#d5ead0" />
        <path d="M-11 -1L-8 0M-11 18L-8 19" stroke="#fffcdf" />
      </g>
      <path d="M11 36L21 40M17 20L23 28M162 29L172 23M163 39L179 38" stroke="#b87742" />
    </>
  );
}

function CoffeeCup({ color }) {
  return (
    <>
      <ellipse rx="40" ry="12" fill="#ffdfa8" />
      <ellipse rx="29" ry="7" fill="#d69168" strokeWidth="1.6" />
      <path d="M-24 -28C-59 -39 -46 -6 -23 -10" strokeWidth="10" />
      <path d="M-24 -28C-59 -39 -46 -6 -23 -10" stroke={color} strokeWidth="5" />
      <path d="M-29 -32Q-26 3 -8 2H8Q25 2 29 -32Z" fill={color} />
      <path d="M-19 -19Q-17 -12 -13 -10" stroke="#fff2c9" strokeWidth="3" />
      <ellipse cy="-32" rx="29" ry="10.5" fill="#fff7d9" />
      <ellipse cy="-30" rx="24" ry="7" fill="#8d503e" stroke="none" />
      <path d="M-10 -31Q0 -35 10 -31M-3 -28H4" stroke="#f8cd87" strokeWidth="2" />
    </>
  );
}

function Conversation() {
  return (
    <>
      <g transform="translate(62 88) rotate(-5)"><CoffeeCup color="#a5c9b3" /></g>
      <g transform="translate(142 96) rotate(6) scale(-.92 .92)"><CoffeeCup color="#efad72" /></g>
      <path className="sketch-draw" pathLength="1" d="M44 40Q33 34 40 26T39 13M154 50Q145 44 151 39Q158 33 152 28" stroke="#b87249" />
      <path d="M70 38Q51 36 55 20C62 1 108 3 111 18Q117 38 81 38L67 46Z" fill="#ffdf9e" />
      <path d="M70 23H70.2M82 22H82.2M94 21H94.2" strokeWidth="5" />
      <g className="sketch-reply">
        <path d="M124 54C93 60 82 31 112 25C146 19 147 43 135 49L141 59Z" fill="#fff9df" />
        <path d="M106 37L125 34M109 44L120 42" stroke="#955e50" />
      </g>
    </>
  );
}

const sketches = { crossroads: CareerCrossroads, laptop: Prototype, coffee: Conversation };

function GatheringSketch({ subject }) {
  const Sketch = sketches[subject];
  return (
    <>
      <svg className="gathering-sketch" viewBox="0 0 200 116" fill="none" stroke="#593849"
        strokeWidth="2.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="99" rx="83" ry="8" fill="#b7673824" stroke="none" />
        <Sketch />
      </svg>
      <svg className="gathering-thread" viewBox="0 0 200 40" preserveAspectRatio="none" fill="none"
        stroke="#aa6c4699" strokeWidth="1.6" strokeDasharray="2 7" strokeLinecap="round" aria-hidden="true" focusable="false">
        <path vectorEffect="non-scaling-stroke" d="M4 20C71 68 125 -24 196 20" />
        <path vectorEffect="non-scaling-stroke" d="M100 2Q23 21 100 38" />
      </svg>
    </>
  );
}

// Start once the title itself is in view. Stacked headings already have
// distance between them, so they need a smaller additional scroll interval.
function readingIndex(headings, navHeight, stacked) {
  const available = window.innerHeight - navHeight;
  const bottoms = headings.map(heading => heading.getBoundingClientRect().bottom);
  const start = Math.min(navHeight + available * .88, bottoms[0] + window.scrollY);
  const step = Math.min(available * (stacked ? .15 : .27), (start - navHeight) / headings.length);
  return bottoms.findLastIndex((bottom, i) => bottom <= start - step * i);
}

export function GatheringExperiences() {
  const row = useRef(null);
  useLayoutEffect(() => {
    const list = row.current;
    const items = [...list.children];
    const headings = items.map(item => item.querySelector('h3'));
    const nav = document.querySelector('.site-header');
    const section = list.closest('.community-initiative');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    let active;
    let read;
    let hovered;

    function draw() {
      frame = 0;
      const stacked = items[0].offsetTop !== items[1].offsetTop;
      const reached = reduced.matches ? -1 : readingIndex(headings, nav.offsetHeight, stacked);
      const next = reduced.matches ? -1 : hovered ?? reached;
      if (active === next && read === reached) return;
      read = reached;
      active = next;
      items.forEach((item, i) => {
        item.toggleAttribute('data-current', i === next);
        item.toggleAttribute('data-underlined', i <= reached || i === next);
      });
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function followScroll() {
      hovered = undefined;
      schedule();
    }
    function point(event) {
      if (event.pointerType !== 'mouse') return;
      const index = items.indexOf(event.target.closest('li'));
      hovered = index < 0 ? undefined : index;
      schedule();
    }
    const observer = new ResizeObserver(() => {
      section.style.setProperty('--nav-edge', nav.offsetHeight + 'px');
      followScroll();
    });
    function updateMotion() {
      if (reduced.matches) window.removeEventListener('scroll', followScroll);
      else window.addEventListener('scroll', followScroll, { passive: true });
      followScroll();
    }
    observer.observe(nav);
    observer.observe(list);
    window.addEventListener('resize', followScroll);
    section.style.setProperty('--nav-edge', nav.offsetHeight + 'px');
    list.addEventListener('pointermove', point);
    list.addEventListener('pointerleave', followScroll);
    reduced.addEventListener('change', updateMotion);
    updateMotion();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', followScroll);
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', followScroll);
      list.removeEventListener('pointermove', point);
      list.removeEventListener('pointerleave', followScroll);
      reduced.removeEventListener('change', updateMotion);
    };
  }, []);

  return (
    <ul className="initiative-experiences" aria-label="Experiences under consideration" ref={row}>
      {communityExperiences.map(({ name, description, subject }) => (
        <li key={name}>
          <GatheringSketch subject={subject} />
          <div>
            <h3>{name}</h3>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
