import React from 'react';
import { ManhattanSketch } from './ManhattanSketch';
import { portion } from './useDrawingProgress';
import './summer-hub-map.css';

// Each pin sits on the island. Offset the sketches and lettering to keep
// the connecting ink visible at phone sizes.
const stops = {
  boba: {
    at: 0, pin: [279, 147], sketch: [221, 86], label: [181, 36, -6],
    art: (
      <g transform="rotate(-11)">
        <path d="M-22 -18L-17 30Q0 36 17 30L22 -18Z" fill="#f5c381" />
        <path d="M-20 -10Q-9 -5 0 -10T20 -10L20 -19H-21Z" fill="#fff5d8" stroke="none" />
        <path d="M-24 -19Q-25 -25 -20 -25L21 -24Q27 -24 24 -17L-22 -16Z" fill="#e48467" />
        <path d="M4 -25L10 -44L17 -42L11 -24Z" fill="#96c2b1" />
        <path d="M-13 -5L-12 9" stroke="#fff6df" />
        <path d="M-10 21h.1M0 25h.1M9 18h.1M-2 13h.1M8 7h.1" strokeWidth="7.8" />
        <path d="M-37 -12L-45 -15M-29 -29L-33 -37M32 -33L38 -39" stroke="#bc7838" />
      </g>
    ),
  },
  games: {
    at: .22, pin: [293, 225], sketch: [206, 196], label: [200, 263, 3],
    route: 'M279 147C310 145 335 179 327 203Q320 222 293 225',
    art: (
      <g transform="rotate(9)">
        <path d="M-26 -13L0 -30L27 -17L26 14L2 32L-25 18Z" fill="#fff0c6" />
        <path d="M-26 -13L2 0V32L-25 18Z" fill="#e48369" />
        <path d="M2 0L27 -17L26 14L2 32Z" fill="#efb552" />
        <path d="M0 -15h.1M-17 0h.1M-6 17h.1M19 -2h.1M14 7h.1M9 17h.1" strokeWidth="6.8" />
        <path d="M-39 6Q-44 -10 -36 -19M-45 -5L-44 -11" stroke="#b87d40" />
      </g>
    ),
  },
  cat: {
    at: .41, pin: [234, 335], sketch: [346, 356], label: [407, 423, -4],
    route: 'M293 225C324 251 311 310 234 335',
    art: (
      <g transform="rotate(-8)">
        <path d="M-31 -6L-30 -33L-12 -20Q-1 -23 12 -19L29 -32L30 -7Q44 25 1 29Q-39 29 -31 -6Z" fill="#ffdc98" />
        <path d="M-25 -23L-17 -16L-25 -12M23 -23L17 -15L24 -12" stroke="none" fill="#d57867" />
        <path d="M-17 -2Q-13 -10 -9 -3M9 -3Q14 -10 18 -2M-3 3L0 6L3 3ZM0 7Q-3 14 -8 10M0 7Q4 14 8 9" />
        <path d="M-24 6L-42 3M-21 12L-40 16M23 6L40 2M22 12L43 17" strokeWidth="2.6" />
        <path d="M-6 -17L-5 -12M3 -18L2 -12" stroke="#c07b49" />
      </g>
    ),
  },
  picnic: {
    at: .7, pin: [602, 75], sketch: [670, 107], label: [615, 189, -4],
    route: 'M234 335C295 335 309 313 365 280S487 226 553 166Q609 119 602 75',
    art: (
      <g transform="rotate(6)">
        <path d="M-31 -6L-24 24Q0 30 25 24L31 -6Z" fill="#e5a457" />
        <path d="M-24 9H25M-21 17H22M-12 4L-10 23M0 5V25M13 4L11 23" stroke="#a3603f" strokeWidth="2.3" />
        <path d="M-17 -11Q-13 -32 -2 -20Q7 -31 14 -10M9 -8Q17 -44 30 -35Q37 -32 22 -7" fill="#ffd76e" />
        <path d="M-25 -5Q-18 -46 2 -38Q20 -35 23 -5" strokeWidth="5" />
        <path d="M-34 -9L34 -9L32 1H2L-9 14L-23 0H-32Z" fill="#fff5dd" />
        <path d="M-19 -6L-9 7M-6 -6H-5M6 -6H7M18 -6H20" stroke="#cd615a" strokeWidth="5" />
      </g>
    ),
  },
  movies: {
    at: .9, pin: [448, 107], sketch: [389, 62], label: [505, 39, 4],
    route: 'M602 75C568 120 541 141 511 133S472 98 448 107',
    art: (
      <g transform="rotate(9)">
        <path d="M-22 -9Q-36 -18 -23 -25Q-26 -37 -13 -33Q-4 -48 5 -35Q17 -43 20 -29Q37 -29 23 -8Z" fill="#ffdc7b" />
        <path d="M-13 -21Q-8 -29 -2 -24M11 -18Q12 -25 17 -23" stroke="#b88243" />
        <path d="M-25 -12H25L18 32H-18Z" fill="#fff2d7" />
        <path d="M-16 -9L-11 29M0 -9V29M16 -9L11 29" stroke="#cf655d" strokeWidth="6" strokeLinecap="butt" />
        <path d="M-34 -19L-44 -23M-33 -4L-48 0M32 -20L41 -27" stroke="#be7f39" />
      </g>
    ),
  },
};

function Stop({ event, t }) {
  const { at, pin: [x, y], sketch: [sx, sy], label: [lx, ly, angle], art } = stops[event.icon];
  const show = at === 0 ? 1 : portion(t, at - .02, at + .07);
  const scale = .68 + .32 * show + .11 * Math.sin(Math.PI * show);
  return (
    <g>
      <path d={`M${x} ${y}L${sx} ${sy}`} stroke="#664352" strokeWidth="2.5" opacity={show} />
      <circle cx={x} cy={y} r={6 + 3 * show} stroke="#fff8e9" strokeWidth="4" fill={show ? '#984656' : '#c78b5e'} />
      <g opacity={show}>
        <g transform={`translate(${sx} ${sy}) scale(${scale}) rotate(${(show - 1) * 18})`} stroke="#513340" strokeWidth="3.5">
          {art}
        </g>
        <text className="nyc-area" x={lx} y={ly} transform={`rotate(${angle} ${lx} ${ly})`}>{event.area}</text>
      </g>
    </g>
  );
}

export function SummerHubMap({ meetups, progress: t }) {
  return (
    <svg className="nyc-drawing" viewBox="0 0 740 450" role="img" focusable="false"
      aria-label={`Manhattan meetup map. ${meetups.map(event => event.name).join('. ')}.`}
      fill="none" strokeLinejoin="round" strokeLinecap="round">
      <ManhattanSketch />
      {meetups.slice(1).map(({ icon }, index) => {
        const { route, at } = stops[icon];
        const progress = portion(t, stops[meetups[index].icon].at + .055, at);
        return (
          <g key={icon} opacity={progress > 0 ? 1 : 0}>
            <path d={route} stroke="#fffcf4" strokeWidth="11" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />
            <path d={route} stroke="#a84456" strokeWidth="6" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - progress} />
            <path d={route} stroke="#e4a043" strokeWidth="12" pathLength="1" strokeDasharray=".001 1" strokeDashoffset={-progress} />
          </g>
        );
      })}
      {meetups.map(event => <Stop key={event.icon} event={event} t={t} />)}
    </svg>
  );
}
