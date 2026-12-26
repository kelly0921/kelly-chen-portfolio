import React from 'react';
import './webpilot-review.css';

// This is an illustration of WebPilot's Smith Accounting sample proposal.
// The actual review portal and WordPress export follow in the screenshot viewer.
const recommendations = [
  {
    title: 'Lead with the benefit',
    why: 'Say what the consultation covers.',
    task: 'Replace the homepage heading',
    detail: 'Use the approved headline and intro.',
  },
  {
    title: 'Move booking up',
    why: 'Make the button visible on mobile.',
    task: 'Link the button to the form',
    detail: 'Keep it on the first mobile screen.',
  },
];

function Check() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path pathLength="1" d="m4 12 5 5 11-11" />
  </svg>;
}

function Ledger() {
  return <svg className="wp-ledger" viewBox="0 0 310 162" fill="none">
    <ellipse cx="155" cy="145" rx="135" ry="10" fill="#324738" opacity=".12" />
    <path d="M45 136a102 102 0 0 1 204 0" fill="#d7e5d8" />
    <g stroke="#31594e" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M207 143Q210 80 236 22M217 85l45-31m-38 7-11-36m-2 81 51-12" />
      <path fill="#5c8d6a" d="M232 34Q226 6 255 5q-1 20-23 29ZM218 49q-25-6-25-33 23 7 25 33ZM242 67q4-27 39-28-4 26-39 28Z" />
      <path fill="#9aba85" d="M230 102q12-27 52-15-11 23-52 15Z" />
      <g transform="rotate(-9 115 87)">
        <rect x="70" y="22" width="106" height="118" rx="10" fill="#366e60" />
        <rect x="64" y="18" width="106" height="118" rx="10" fill="#fffdf3" />
        <path d="M80 18v117" />
        <path d="M74 37h12m-12 15h12M74 67h12M74 82h12m-12 15h12m-12 15h12" strokeWidth="3" strokeLinecap="round" />
        <path d="M99 36h46M99 45h24M99 59h53M99 69h53M99 79h53M99 89h53M99 99h53M99 109h53" opacity=".5" />
        <path d="m101 92 12-13 11 6 23-24m-10 1 11-2-1 11" strokeWidth="3" stroke="#c8843b" strokeLinecap="round" />
      </g>
      <g transform="rotate(8 174 104)">
        <rect x="140" y="58" width="73" height="90" rx="9" fill="#163e38" />
        <rect x="136" y="54" width="73" height="90" rx="9" fill="#337567" />
        <rect x="145" y="64" width="55" height="17" rx="3" fill="#e6eed6" />
        <path d="M179 69v7m6-7v7m6-7v7" />
        {[0, 1, 2].map(row => <path key={row} d="M146 0h37" transform={'translate(0 ' + (93 + row * 16) + ')'} stroke="#faf8ea" strokeWidth="9" strokeDasharray="9 5" />)}
        <path d="M194 89v9m0 6v26" stroke="#ffca73" strokeWidth="10" />
      </g>
    </g>
    <g stroke="#97602e" strokeWidth="1.7" fill="#efaa4f">
      {[0, 1, 2, 3].map(i => <rect key={i} x="213" y={138 - i * 8} width="44" height="8" rx="4" />)}
      <ellipse cx="235" cy="114" rx="22" ry="5" fill="#ffda86" />
      <circle cx="67" cy="121" r="25" />
      <circle cx="63" cy="120" r="25" fill="#ffda86" />
      <path strokeWidth="3" strokeLinecap="round" d="M70 111c-12-6-19 5-7 8s5 15-8 9m8-23v29" />
    </g>
  </svg>;
}

function Homepage() {
  return <div className="wp-site">
    <div className="wp-masthead">
      <svg viewBox="0 0 32 30" fill="currentColor"><path d="M1 9 16 1l15 8v2H1zm3 5h5v10H4zm10 0h4v10h-4zm9 0h5v10h-5zM1 26h30v3H1z" /></svg>
      Smith Accounting
      <i />
    </div>
    <div className="wp-copy">
      <div className="wp-before">
        <strong>Welcome to Smith Accounting.</strong>
        We provide professional accounting services.
      </div>
      <div className="wp-after">
        <strong>Get clear answers about your business finances.</strong>
        Book a consultation with a small‑business tax specialist.
      </div>
    </div>
    <Ledger />
    <div className="wp-book">Schedule a Consultation <span>→</span></div>
    <div className="wp-fold">Booking button below ↓</div>
  </div>;
}

function Review() {
  return <div className="wp-sheet wp-suggestions">
    <div className="wp-sheet-title"><img src="/assets/project-webpilot-icon.svg" alt="" />AI recommendations</div>
    {recommendations.map(({ title, why }, i) => (
      <div className={'wp-row wp-change-' + i} key={title}>
        <span className="wp-number"><b>{i + 1}</b><Check /></span>
        <div><strong>{title}</strong><span>{why}</span></div>
      </div>
    ))}
    <div className="wp-request">
      <span>?</span>
      <div><strong>Ask the client</strong>Verify the fee and testimonial.</div>
    </div>
    <div className="wp-decision">
      <div className="wp-approval">
        <span>Client review</span><strong>Approve</strong>
      </div>
      <div className="wp-stamp"><Check /> Client approved</div>
    </div>
    <svg className="wp-cursor" viewBox="0 0 38 44">
      <path d="M4 3 33 24l-13 1-8 13Z" stroke="white" strokeLinejoin="round" strokeWidth="3" fill="#172d33" />
    </svg>
  </div>;
}

function Plan() {
  return <div className="wp-sheet wp-plan">
    <div className="wp-sheet-title">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M6 2h13l7 7v21H6zM19 2v8h7M11 15h10m-10 5h10m-10 5h6" />
      </svg>
      WordPress plan
    </div>
    {[...recommendations, { task: 'Test the booking flow', detail: 'Check the link and form on mobile.' }].map(({ task, detail }, i) => (
      <div key={task} className="wp-row" style={{ '--index': i }}>
        <span className="wp-number">{i + 1}</span>
        <div><strong>{task}</strong><span>{detail}</span></div>
      </div>
    ))}
    <div className="wp-hold">Pending · Fee and testimonial</div>
  </div>;
}

export function WebPilotReview() {
  return <div className="wp-scene" role="img" aria-label="In WebPilot’s fictional Smith Accounting example, a reviewer previews two AI suggestions. The new headline explains the benefit of a consultation and the booking button moves onto the first mobile screen. The client approves the proposal. The WordPress plan covers the copy, button link and mobile testing. The fee and testimonial still need verification.">
    <div className="wp-stage" aria-hidden="true">
      <div className="wp-headings">
        <span>Where can visitors book?</span>
        <span>Preview the changes</span>
        <span>Check what’s missing</span>
        <span>The client decides</span>
        <span>Approved for implementation</span>
      </div>
      <div className="wp-board">
        <Homepage />
        <Review />
        <Plan />
      </div>
      <div className="wp-instruction">Scroll to review the suggestions ↓</div>
    </div>
  </div>;
}
