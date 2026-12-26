import React from 'react';
import { portion } from './useDrawingProgress';

// The paper pieces sit behind the prints so the photos themselves mask
// the entrance. Both motions reverse with the reader's scroll position.
function Keepsake({ name, paper, ink, pose, stamp, children }) {
  return (
    <g transform={pose} strokeLinejoin="round" strokeLinecap="round">
      <path d="M5 0H339Q352 20 365 0H469Q474 0 474 5V47C454 49 454 77 474 79V121Q474 126 469 126H365Q352 106 339 126H5Q0 126 0 121V79C20 77 20 49 0 47V5Q0 0 5 0Z"
        fill={paper} stroke={ink} strokeWidth="2.6" />
      <g stroke={ink} strokeWidth="2" fill="none">
        <path d="M12 37V11L330 10M12 89V115L330 116M373 10H462V37M373 116H462V89" opacity=".72" />
        <path d="M352 19V107" strokeDasharray="5 8" />
        {children}
      </g>
      <text x="211" y="80" fill="#492e3e" textAnchor="middle">{name}</text>
      <g opacity={stamp} transform={`translate(409 63) rotate(-9) scale(${1.24 - stamp * .24})`}>
        <g stroke={ink} strokeWidth="3" fill="none">
          <circle r="41" strokeDasharray="71 3 22 1 104 4 54" />
          <path d="M-27 -20Q0 -48 27 -20M-27 20Q0 48 27 20" strokeWidth="2" />
        </g>
        <text x="0" y="10" fontSize="31" fill={ink} textAnchor="middle">2024</text>
      </g>
    </g>
  );
}

export function ConferenceKeepsakes({ progress }) {
  const forte = 1 - portion(progress, 0, .48);
  const grace = 1 - portion(progress, .04, .56);
  return (
    <svg className="conference-keepsakes" viewBox="0 0 600 338" role="img"
      aria-label="Illustrated keepsakes from Forté C2B and Grace Hopper Celebration in 2024" focusable="false">
      <Keepsake name="Forté C2B" ink="#406461" paper="#cfe3d8" stamp={portion(progress, .39, .5)}
        pose={`translate(${21 - 355 * forte} ${52 - 86 * forte}) scale(${1 - .38 * forte}) rotate(${-8 + 12 * forte} 237 63)`}>
        <path d="M27 94H97M31 94V61H47V94M50 94V47H55V38H61V24M61 38H67V47H72V94M77 94V68H93V94"
          fill="#fff3d9" strokeWidth="3" />
        <path d="M38 71V77M38 83V87M58 56V80M65 56V80M85 77V85M81 40H95M88 33V47" strokeWidth="3" />
      </Keepsake>
      <Keepsake name="Grace Hopper" ink="#974c42" paper="#ffdfb2" stamp={portion(progress, .5, .62)}
        pose={`translate(${102 - 440 * grace} ${174 - 115 * grace}) scale(${1 - .38 * grace}) rotate(${5 + 3 * grace} 237 63)`}>
        <path d="M27 41H90V86H27Z" fill="#fff4db" strokeWidth="3" />
        <path d="M27 51H90M35 46H36M43 46H44M47 60L38 68L47 76M69 60L78 68L69 76M62 57L55 79" strokeWidth="3" />
        <path d="M81 21Q82 33 95 34Q83 35 81 47Q79 36 68 34Q80 32 81 21Z" fill="#f9b357" />
      </Keepsake>
    </svg>
  );
}
