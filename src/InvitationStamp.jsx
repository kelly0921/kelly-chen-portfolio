import React from 'react';

// Decorative letterpress artwork. The invitation gives the date and
// location in text, independently of the illustration and its motion.
export function InvitationStamp() {
  return (
    <svg className="invitation-stamp" viewBox="0 0 344 234" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="invitation-sunset" x2="0" y2="1">
          <stop stopColor="#504064" />
          <stop offset=".42" stopColor="#b86c76" />
          <stop offset=".73" stopColor="#ffad6d" />
          <stop offset="1" stopColor="#ffe1a4" />
        </linearGradient>
        <pattern id="invitation-windows" patternUnits="userSpaceOnUse" width="12" height="14">
          <path fill="#ffe6a4" d="M1 1h2v4H1zM7 6h2v3H7z" />
        </pattern>
        <path id="invitation-city" d="M16 149V100H27V87H47V130H54V76H58V66H65V54H68V47H72V54H75V66H82V76H86V117H93V99H109V134H119V96H126V86H140V113H151V149Z" />
        <mask id="invitation-perforations">
          <path fill="white" d="M0 0H168V204H0Z" />
          <path d="M0 0H168V204H0Z" stroke="black" strokeWidth="10" strokeLinecap="round" strokeDasharray=".1 11.9" />
        </mask>
      </defs>
      <g transform="translate(156 11) rotate(8 84 102)">
        <path d="M0 0H168V204H0Z" fill="#fffbe9" mask="url(#invitation-perforations)" />
        <path d="M11 11H156V193H11Z" stroke="#6e4052" strokeWidth="2" />
        <path fill="url(#invitation-sunset)" d="M16 16H151V157H16Z" />
        <circle cx="113" cy="65" r="25" fill="#ffe4a2" />
        <path d="M28 42h5m-2.5-3v6M53 27h5m-2.5-3v6M92 44h3m-1.5-2v4M123 26h4m-2-2v4"
          stroke="#fff0ba" strokeLinecap="round" strokeWidth="2" />
        <path fill="#a35d68" d="M16 144V96H32V75H40V103H91V92H105V84H115V116H133V107H151V146Z" />
        <use href="#invitation-city" fill="#4b324a" />
        <use href="#invitation-city" fill="url(#invitation-windows)" opacity=".72" />
        <path d="M70 49V31" stroke="#4b324a" strokeWidth="2" />
        <path d="M16 128H151V155H16Z" fill="#3c324c" />
        <path d="M31 137H53M46 146H80M61 140H68M94 133H120M100 141H131M96 148H112"
          stroke="#ffd08a" strokeWidth="2" strokeLinecap="round" />
        <text x="83" y="183" fill="#733a44" textAnchor="middle" fontSize="27" letterSpacing="1">New York</text>
      </g>
      <g transform="rotate(-9 110 123)" stroke="#643e51" strokeWidth="2.5">
        <g className="invitation-postmark">
          <circle r="51" cx="111" cy="125" strokeDasharray="201 3 60 3" />
          <circle r="44" cx="111" cy="125" strokeWidth="1.4" />
          <path d="M3 102C22 90 40 119 64 101M1 116C20 103 39 133 60 116M1 130C19 117 39 147 60 130M5 144C26 131 40 161 64 144" />
          <path d="M79 108H143M79 143H143" strokeWidth="1.7" />
          <text x="111" y="135" fill="#643e51" textAnchor="middle" stroke="none" fontSize="30">2027</text>
        </g>
      </g>
    </svg>
  );
}
