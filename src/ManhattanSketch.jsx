import React, { memo, useId } from 'react';

// The long axis follows the avenues. The southern tip is the origin of
// this sketch, with the Hudson above the grid and the East River below.
const shore = 'M0 0L8 -18L22 -23L26 -40L62 -49L68 -45L98 -54L132 -73L175 -92L205 -94L223 -105L267 -110L283 -116L326 -111L385 -114L453 -107L502 -102L527 -104L588 -94L642 -105L761 -89L761 98L596 92L534 85L504 77L463 82L425 77L390 89L357 85L335 77L306 88L279 94L249 115L214 126L185 121L158 111L134 94L120 63L76 48L46 29L20 16Z';

function Park({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} strokeWidth="2.4">
      <path d="M0 2Q-16 0 -10 -14C-11 -29 8 -30 8 -15Q20 -4 0 2Z" fill="#9db885" stroke="#52685b" />
      <path d="M-6 -14Q-6 -19 -2 -20" stroke="#e9e7ae" />
      <path d="M0 -12V9M0 -5L5 -10" stroke="#735343" />
    </g>
  );
}

function Skyline() {
  return (
    <g stroke="#695058" strokeWidth="2.5" fill="#ffefd0">
      {/* One World Trade Center and the downtown waterfront */}
      <g transform="translate(124 302) rotate(-4)">
        <path d="M-10 1L-6 -56H6L11 1Z" />
        <path d="M-6 -56L10 0H-9Z" fill="#9cbabd" strokeWidth="1.7" />
        <path d="M0 -56V-73M-19 1V-25H-10V1M11 -17H20V0M-23 2Q0 -1 24 1" />
      </g>
      {/* The Empire State Building */}
      <g transform="translate(409 205) rotate(3)">
        <path d="M-18 0V-21L-12 -23V-43H-8V-56H-4V-65H4V-56H9V-44H14V-21H19L20 0Z" />
        <path d="M0 -65V-79M-6 -41L-6 -6M0 -49V-6M7 -40V-6" strokeWidth="2.2" />
        <path d="M-17 -20H-12V-2H-17ZM13 -20H18V-2H13Z" stroke="none" fill="#dfaf76" />
        <path d="M-32 0L-29 -17L-17 -17V0M20 0V-32H29L30 0M-35 1H34" fill="#b8c6bb" />
      </g>
      {/* Brooklyn Bridge */}
      <g transform="translate(122 326) rotate(28)">
        <path d="M-25 3Q8 -1 42 -31Q74 -1 132 -30Q165 0 199 3M42 -28L132 -29" fill="none" />
        <path d="M10 -5V6M22 -12V6M61 -19V6M75 -15V6M89 -15V6M104 -16V6M117 -21V6M150 -15V6M164 -7V6" strokeWidth="1.7" />
        {[42, 132].map(x => (
          <g key={x} transform={`translate(${x})`}>
            <path d="M-12 17L-11 -34L11 -35L13 17Z" fill="#c28e6a" />
            <path d="M-6 9V-16Q0 -32 6 -16V9Z" fill="#ffefd1" />
            <path d="M-14 -35H13M-12 -30H12" />
          </g>
        ))}
        <path d="M-22 6Q40 3 200 4L200 11L-22 12Z" fill="#edd2a2" />
      </g>
      <Park x="172" y="291" scale=".83" />
      <Park x="347" y="174" scale=".69" />
      <Park x="360" y="176" scale=".57" />
      <Park x="563" y="80" scale=".72" />
      <Park x="578" y="78" />
      <Park x="591" y="70" scale=".68" />
      <Park x="633" y="45" scale=".86" />
      <Park x="647" y="39" scale=".62" />
      <g transform="translate(91 153) rotate(-6)">
        <path d="M-27 0H27L16 11H-19Z" fill="#ba6460" />
        <path d="M-15 -1V-13H12L17 -1M-9 -13V-23H-1V-13" />
        <path d="M-9 -8V-6M-2 -8V-6M5 -8V-6" />
        <path d="M-37 15Q-28 9 -20 14T-2 14T15 14T32 14M-13 22L6 21" fill="none" stroke="#67969b" />
      </g>
    </g>
  );
}

export const ManhattanSketch = memo(function ManhattanSketch() {
  const id = useId();
  return (
    <g strokeWidth="2.3" stroke="#bc996b">
      <defs>
        <clipPath id={id + '-shore'}><path d={shore} /></clipPath>
        <radialGradient id={id + '-wash'}>
          <stop offset=".59" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-edge'} x2="0" y2="1">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".13" stopColor="white" />
          <stop offset=".87" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={id + '-fade'}>
          <rect width="740" height="450" fill={`url(#${id}-edge)`} stroke="none" />
        </mask>
        <mask id={id + '-paper'}>
          <g mask={`url(#${id}-fade)`}>
            <ellipse cx="368" cy="222" rx="377" ry="242" transform="rotate(-18 368 222)" fill={`url(#${id}-wash)`} stroke="none" />
          </g>
        </mask>
      </defs>
      <g mask={`url(#${id}-paper)`}>
        <path fill="#c6e3df" stroke="none" d="M0 0H740V450H0Z" />
        <g transform="translate(72 330) rotate(-24)">
          <path d="M-20 126Q85 127 157 179L220 187L295 151L338 154L382 140L430 151L446 137L475 142L552 149L680 140L743 153V400H-20Z" fill="#f5ecd5" stroke="#a6bdb0" />
          <path d="M249 183L252 281M280 173L289 257M313 175L321 246M354 168L371 272M393 162L406 251M419 174L455 261M201 219L432 183M284 237L470 215" stroke="#e7d6ba" strokeWidth="5" />
          <g fill="#f8e9ca" stroke="#a4997e">
            <path d={shore} />
            {[126,156,195,224,246,274,290,315,357,405,423,437].map((x,i) => (
              <path key={x} transform={`translate(${x} ${[-70,-82,-93,-104,-106,-112,-114,-111,-113,-110,-109,-109][i]})`}
                d={`M0 2V-${i % 3 === 0 ? 16 : 10}h6V2`} strokeWidth="1.6" />
            ))}
          </g>
          <g clipPath={`url(#${id}-shore)`} stroke="#fffcf1" strokeWidth="5">
            {Array.from({length: 25}, (_,i) => (
              <path key={i} transform={`translate(${205 + 21 * i} 0)`} d={`M0 -120Q${i % 3 * 3 - 3} -48 0 141`} strokeWidth={i % 5 ? 4 : 7} />
            ))}
            {[-89,-65,-39,-13,12,37,62,87,110].map((y,i) => (
              <path key={y} d={`M${i < 3 ? 135 : 115} ${y} Q321 ${y + 7} 710 ${y - 2}`} />
            ))}
            <path d="M11 6L167 -84M33 31L175 -57M61 44L181 -31M103 61L180 11M138 95L208 40M100 -67L175 114M67 -61L140 99M41 -47L93 65M0 -24L72 55M135 -82L215 91" />
            <path d="M25 -5L134 -23Q191 -7 240 -6L334 -19L437 -48L600 -70" stroke="#e5c28e" strokeWidth="9" />
            <path d="M25 -5L134 -23Q191 -7 240 -6L334 -19L437 -48L600 -70" />
            <path d="M533 -41L738 -42L738 18L531 21Z" fill="#c5d79d" stroke="#97b494" strokeWidth="2.3" />
            <path d="M553 6Q616 -32 670 -23T748 -6M593 -45L644 17" stroke="#f6efcc" strokeWidth="3" />
            <path d="M618 -18Q606 -38 643 -26T667 -4T638 -6Z" stroke="none" fill="#97c4c4" />
            <path d="M251 -7L271 -6L272 9L249 8ZM342 -10L363 -11V10H342Z" fill="#b6c799" stroke="none" />
          </g>
          <g stroke="#75a4a3" opacity=".75">
            <path d="M57 -82Q76 -77 99 -88M92 -116L121 -129M187 -138L199 -139M290 -130L349 -130M385 -129L400 -128M324 128Q343 123 362 129M348 117H371M266 132H275M20 57L44 71M63 102L83 111M187 154H221" />
          </g>
        </g>
      </g>
      <Skyline />
      <g className="nyc-rivers" stroke="none" fill="#557c7d">
        <text transform="translate(24 123) rotate(-29)">Hudson R.</text>
        <text transform="translate(410 299) rotate(-24)">East River</text>
      </g>
    </g>
  );
});
