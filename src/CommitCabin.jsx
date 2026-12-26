import React from 'react';

function Fir({ x, y, scale, shade = '#254747' }) {
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}>
    <path stroke="#543934" strokeWidth="5" d="M0 0v-102" />
    <path fill={shade} d="M0-138-19-91l10-3-19 38 13-4-22 45 35-9 39 9-21-43 12 3-20-39 11 4Z" />
    <path fill="#dbe0de" d="M0-138-19-91l11-8 8-1 7-9zm-12 59-16 23 22-14 12 4-4-9zm-9 37-16 27 33-21 16 6-10-9Z" />
    <path fill="#102f37" opacity=".37" d="M0-138 19-90 8-94l20 39-12-3 21 43L0-25Z" />
  </g>;
}

// Separate ranges and foreground keep the lodge in frame above the mobile receipt.
export function CommitCabin() {
  return <div className="ct-land">
    <div className="ct-sun" />
    <svg className="ct-range" viewBox="0 0 1100 680" preserveAspectRatio="none">
      <path fill="#fff7de" opacity=".86" d="m0 164 73-9 72 4 77-6 51 10-90 4H0Zm266-44 71-7 61 6 73-3 27 5-72 4Zm545 39 112-6 54-12 123 12v6Z" />
      <path fill="#cb9790" d="M0 260 85 202l58 32 120-73 119 90 78-59 43 22 62-61 76 53 127-89 147 147 87-75 98 49v256H0Z" />
      <path fill="#ffe8ce" d="m166 220 97-59 100 75-48-20-39-30 2 15-19-16-17 19-1-10-23 25 2-16Z" />
      <path fill="#9e7780" d="m0 220 55 28 22-9 111 55 94-44 67-47 92 54 139-133 179 156 147-79 194 103v190H0Z" />
      <path fill="#785e70" d="m580 124 179 156-121-72-33-30-18-5-9-20-45 57 32-55Z" />
      <path fill="#ffe8db" d="m464 235 116-111 130 115-76-44-37-37-3 12-16-20-17 38-4-13-27 33 4-18Zm-183 16 68-48 64 39-41-14-17-11-13 9-2-7-35 28Z" />
      <path fill="#645568" d="m0 253 40-18 61 41 106 36 79-24 156 17 85-51 124 30 134-19 170-21 145 38v211H0Z" />
      <path fill="#455361" d="M0 298q146 54 245 48t186-36q60-15 148 8t261 0l260-38v240H0Z" />
      <path fill="#f7ebdc" d="M0 444q245-79 425-34t315 2q186-74 360 6v262H0Z" />
      <path fill="#ddd8de" d="M0 505q191-28 398 10t329-6q266-64 373 12v159H0Z" />
    </svg>
    <svg className="ct-lodge" viewBox="0 0 550 380">
      <g opacity=".96">
        <Fir x={73} y={254} scale={1.48} shade="#475c5d" />
        <Fir x={128} y={255} scale={1.04} shade="#475c5d" />
        <Fir x={462} y={240} scale={1.3} shade="#475c5d" />
        <Fir x={502} y={259} scale={1.08} shade="#475c5d" />
      </g>
      <path fill="#efe6de" d="M-1100 238Q-450 210 0 250q106-36 260-2t290-11q225-54 1100 0v450H-1100Z" />
      <path fill="#c3bcc5" d="m110 284 112-41 230 7 62 27-168 30Z" />
      <g className="ct-smoke" fill="none" stroke="#fff5df" strokeWidth="8" strokeLinecap="round">
        <path d="M355 76q-24-13 4-28t-6-29" />
      </g>
      <path fill="#6c4141" d="M341 65h27v83h-27z" />
      <path fill="#fffaf1" d="M337 72q-4-11 9-11h17q12 0 8 11Z" />
      <path fill="#633835" d="M136 265V152l130-65 141 54v116l-99 25Z" />
      <path fill="#a45130" d="m114 278 94-188 100 192Z" />
      <path fill="#7b3a26" d="M206 98v183l102 1Z" />
      <path fill="#34323e" d="m203 92 118-11 124 152-142 33Z" />
      <path fill="#584252" d="m235 117 66 138 133-28-102-116Z" />
      <path stroke="#806372" strokeWidth="2" d="m260 134 61 113m-32-116 58 110m-31-114 58 106m-26-97 55 94" />
      <path fill="#ece6e4" d="m199 85 122-10 122 147-27-10-32-46-11 7-29-26-32 10-24-15-17 7-33-17Z" />
      <path fill="#fffaf0" d="m200 82 114-12q12-1 19 11l63 74-39-23-27 9-28-10-22 6-14-15-29 4Z" />
      <path stroke="#502b2c" strokeWidth="14" fill="none" d="M99 281 205 98l110 184" />
      <path stroke="#fff6e9" strokeWidth="13" strokeLinecap="round" fill="none" d="m97 274 104-185q6-9 13 1l106 183" />
      <path fill="#39292b" d="m208 132 34 67h-68zM145 219h120v61H145Z" />
      <g fill="#c78350">
        <path d="m208 142 25 52h-51Z" />
        <path className="ct-light" d="M150 224h30v42h-30Z" />
        <path className="ct-light" d="M190 224h31v53h-31Z" />
        <path className="ct-light" d="M231 224h29v42h-29Z" />
      </g>
      <path stroke="#50302b" strokeWidth="4" d="M208 138v57m-24-16h49m-84 59h31m52 0h28m-95-13v42m81-42v42" />
      <path fill="#432e31" d="M115 274h192v10H115zm65 11h56v9h-56zm-9 10h76v8h-76z" />
      <path stroke="#fff5eb" strokeWidth="4" d="M177 286h61m-72 10h85" />
      <path fill="#fffaf0" d="M-1100 290Q-220 265 0 300q73-40 182 11 65 32 152-6t216-31q240 12 1100-31v400H-1100Z" />
      <Fir x={33} y={340} scale={2.32} />
      <Fir x={98} y={353} scale={1.12} shade="#38605a" />
      <Fir x={424} y={302} scale={1.13} shade="#38605a" />
      <Fir x={503} y={354} scale={2.1} />
      <path fill="#ede4e1" d="M-1100 344Q-490 306 0 330q123 6 199 50h173q71-57 178-52t1100 2v700H-1100Z" />
      <path fill="#ddd5da" d="M189 302q202 34 32 78C90 414 6 456 40 678h340c-61-135-160-218-40-298q75-50-114-78Z" />
    </svg>
  </div>;
}
