import React from 'react';
import { applyFirstSetup } from './ProjectProfiles';
import './applyfirst-alert.css';

// Same options and order as the beta's WelcomeSetup form. The walkthrough
// replays Maya's choices without presenting a second, live signup form.
const choices = [
  ['Freshman', 'Sophomore', 'All class years'],
  ['Software Engineering', 'Product Management', 'Design', 'Quant / Finance', 'Access & Prep'],
  ['Openings Only', 'Openings & Deadlines', 'Prep, Openings & Deadlines'],
];

function Sky() {
  return (
    <svg className="af-flight" viewBox="0 0 380 210" fill="none">
      <circle cx="230" cy="98" r="88" fill="#fff" opacity=".56" />
      <circle cx="230" cy="98" r="103" stroke="#87ccd8" strokeDasharray="2 7" />
      <path className="af-clouds" fill="#fff" d="M16 88q0-14 16-14 5-34 39-24 13 4 17 20 24-2 26 18zM271 174q0-12 15-14 4-25 27-21 13 2 17 15 23-4 26 20z" />
      <path className="af-trail" d="M-4 156C37 204 140 183 128 137S52 141 102 164Q149 185 210 123" stroke="#319eb0" strokeWidth="2.4" strokeDasharray="5 7" strokeLinecap="round" />
      <path fill="#ffa75e" d="M148 21l3 10 10 3-10 3-3 10-3-10-10-3 10-3zM326 84l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
      <path fill="#359fb5" d="M185 158l2 7 7 2-7 2-2 7-2-7-7-2 7-2z" />
      <circle fill="#ffa75e" cx="57" cy="129" r="4" />
    </svg>
  );
}

function Brand() {
  return <div className="af-brand"><img src="/assets/applyfirst-mark.svg" alt="" />ApplyFirst</div>;
}

function Preferences() {
  return (
    <div className="af-setup">
      <Brand />
      <div className="af-fields">
        <img src={applyFirstSetup.blank} width="322" height="237" alt="" />
        <img className="af-filled" src={applyFirstSetup.chosen} width="322" height="237" alt="" />
        <span className="af-focus" />
        {choices.map((options, i) => (
          <div className="af-options" key={options[0]} style={{ '--index': i }}>
            {options.map(option => <span key={option}>{option}</span>)}
          </div>
        ))}
      </div>
      <img className="af-enable" src={applyFirstSetup.enable} width="322" height="50" alt="" />
      <svg className="af-cursor" viewBox="0 0 28 32">
        <path d="M2 2L25 18L15 19L10 29Z" fill="#15263e" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Match() {
  return (
    <div className="af-match">
      <div className="af-source">
        <span>Checking official source…</span>
        <span>Applications open</span>
      </div>
      <strong>LinkedIn First Play</strong>
      <span>12-week engineering program</span>
      <div className="af-criteria">
        <span>Freshman</span>
        <span>Software Engineering</span>
      </div>
    </div>
  );
}

function OpeningEmail() {
  return (
    <div className="af-mail">
      <div className="af-envelope">
        <div className="af-back" />
        <div className="af-flap" />
        <div className="af-letter">
          <div><Brand /><span>New email</span></div>
          <strong>First Play is now open</strong>
          <p>You’re a freshman interested in software engineering opportunities.</p>
        </div>
        <div className="af-wing" />
        <div className="af-fold" />
        <svg viewBox="0 0 380 192" className="af-seal">
          <circle cx="190" cy="113" r="26" fill="#fff" />
          <path d="M179 113L187 121L202 104" stroke="#087d90" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    </div>
  );
}

export function ApplyFirstAlert() {
  return (
    <div className="af-scene" role="img" aria-label="Maya chooses Freshman, Software Engineering and Openings Only, then activates email alerts. ApplyFirst checks the official source. A paper airplane unfolds into an example email explaining why LinkedIn First Play matches her preferences.">
      <div className="af-story" aria-hidden="true">
        <Sky />
        <svg className="af-route" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#319eb0" strokeLinecap="round">
          <path d="M0 0 Q24 -51 46 28" />
          <path d="M0 0 Q91 18 28 56" />
        </svg>
        <div className="af-titles">
          <span>Maya sets her preferences</span>
          <span>ApplyFirst checks for openings</span>
          <span>A match lands in Maya’s inbox</span>
        </div>
        <div className="af-demo">
          <Preferences />
          <Match />
        </div>
        <OpeningEmail />
        <div className="af-note">Scroll to follow Maya ↓</div>
      </div>
    </div>
  );
}
