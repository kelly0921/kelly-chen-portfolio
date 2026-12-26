import React from 'react';
import { cabinGroup, cabinQuote } from './ProjectProfiles';
import { CommitCabin } from './CommitCabin';
import './commit-trip.css';

const total = cabinQuote(true).total.toLocaleString('en-US');
const mina = cabinGroup.find(friend => friend.name === 'Mina');

// Windows on the same reversible timeline. All four acceptances finish before
// the first individual authorization. No payment controls or SDKs are mounted.
const phase = (start, duration) => 'clamp(0, (var(--p) - ' + start + ') / ' + duration + ', 1)';
const friends = cabinGroup.map((person, i) => {
  const turn = .605 + i * .083;
  return {
    ...person,
    timing: {
      '--join': i === 3 ? 'var(--join-last)' : 1,
      '--sent': i < 2 ? 1 : phase(i === 2 ? .035 : .105, .045),
      '--agree': phase([.313, .413, .466, .515][i], .032),
      '--turn': phase(turn, .022),
      '--press': phase(turn + .027, .03),
      '--authorized': phase(turn + .055, .021),
      '--next': phase(turn + .083, .022),
    },
  };
});

function Portrait({ name }) {
  return <svg className={'ct-face ct-' + name} viewBox="0 0 50 50">
    <circle cx="25" cy="25" r="25" fill="var(--sky)" />
    {name === 'Mina' && <path d="M7 40q3-8 3-19a15 15 0 0 1 30 0q0 11 3 19Z" fill="var(--hair)" />}
    <path d="M3 54q3-17 22-17t22 17" fill="var(--coat)" />
    <path d="M20 32v6q5 9 10 0v-6" fill="var(--skin)" />
    <rect x="12" y="9" width="26" height="27" rx="12" fill="var(--skin)" />
    <path fill="var(--hair)" d="M11 24C3 5 31 0 38 13q4 5 0 12l-5-10q-3 4-17 4l-4 6Z" />
    {name === 'Quinn' && <path fill="#a9502b" d="M9 16a16 14 0 0 1 32 0v3H9Z" />}
    {name === 'Quinn' && <path fill="#783527" d="M8 14h34v5H8Z" />}
    {name === 'Noah' && <path d="M12 24q4 9 13 8t13-8q0 14-13 14T12 24" fill="var(--hair)" />}
    {name === 'Tess' && <path fill="var(--hair)" d="M9 29Q-1 13 13 11 18-1 29 6q11-2 12 11 7 10-4 16l-3-12-8-8-11 7-2 11Z" />}
    <path d="M20 23v1m10-1v1" stroke="#341f26" strokeWidth="2.3" strokeLinecap="round" />
    <path d="M22 29q3 3 6 0" fill="none" stroke="#6e3531" strokeWidth="1.5" strokeLinecap="round" />
  </svg>;
}

function CostComparison() {
  return <div className="screen-example ct-comparison">
    {cabinGroup.slice(2).map(({ name, item, share }) => (
      <div key={name}>
        <Portrait name={name} />
        <b>{name}</b>
        <span>{item}</span>
        <b>${share}</b>
      </div>
    ))}
  </div>;
}

function PrivateBudget() {
  return <dl className="screen-example screen-figures ct-budget">
    <div><dt>Private limit</dt><dd>${mina.limit}</dd></div>
    <div><dt>Mina’s share</dt><dd>${mina.share}</dd></div>
    <div><dt>Under budget</dt><dd>${mina.limit - mina.share}</dd></div>
  </dl>;
}

export const commitExamples = { Quote: CostComparison, Share: PrivateBudget };

function Check() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    <path pathLength="1" d="m5 12 4.4 4.5L19 7" />
  </svg>;
}

function Friend({ person }) {
  const { name, item, share, message, timing } = person;
  return <div className="ct-person" style={timing}>
    <Portrait name={name} />
    <div className="ct-lines">
      <strong>{name}</strong>
      <div className="ct-change">
        <span className="ct-typing">•••</span>
        <span className="ct-message">{message}</span>
        <span className="ct-item">{item}</span>
        <span className="ct-status">Authorized</span>
      </div>
    </div>
    <div className="ct-amount">
      ${share}
      <i>
        <Check />
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M6 10V8a6 6 0 1 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1Zm3 0h6V8a3 3 0 0 0-6 0Z" />
        </svg>
      </i>
    </div>
  </div>;
}

function Decisions() {
  return <div className="ct-actions ct-change">
    <div className="ct-step ct-hint">Scroll to plan the trip ↓</div>
    <div className="ct-step ct-review">Everyone reviews the same quote</div>
    <div className="ct-step ct-private">
      <span>Mina’s limit <strong>${mina.limit} · private</strong></span>
      <strong className="ct-tap">Accept ${mina.share} share</strong>
    </div>
    <div className="ct-step ct-consent">Waiting for everyone to agree</div>
    <div className="ct-step ct-next">Next, each friend authorizes their share</div>
    {friends.map(({ name, share, timing }) => (
      <div className="ct-step ct-approval" key={name} style={timing}>
        <span>{name}’s turn</span>
        <strong className="ct-tap">Authorize ${share}</strong>
      </div>
    ))}
    <div className="ct-step ct-finish">
      <strong>All four shares authorized</strong>
      <span>No funds captured</span>
    </div>
  </div>;
}

export function CommitTrip() {
  const split = friends.map(({ name, item, share }) => name + ', ' + item + ', $' + share).join('. ');
  return <div className="ct-scene" role="img" aria-label={'Four friends plan a cabin stay for February 12–14. ' + split + '. Mina checks her share against her private $419 limit. All four agree to version 1, then separately authorize their shares in a PayPal Sandbox illustration. $' + total + ' authorized. No funds captured.'}>
    <div className="ct-stage" aria-hidden="true">
      <CommitCabin />
      <div className="ct-destination">
        <strong>Cabin weekend</strong>
        <span>Feb 12–14 · 4 friends</span>
      </div>
      <div className="ct-receipt">
        <div className="ct-paper">
          <div className="ct-title ct-change">
            <div className="ct-step ct-chat">
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
                <path d="M16 4C9 4 3 9 3 15c0 3 1 6 4 8l-2 6 8-3c9 2 16-4 16-11 0-6-6-11-13-11Z" />
                <path strokeWidth="3.5" strokeLinecap="round" d="M10 15h.1m5.9 0h.1m5.9 0h.1" />
              </svg>
              Group chat
            </div>
            <div className="ct-step ct-quote">Proposed split</div>
            <div className="ct-step ct-accepted">All 4 agreed</div>
            <div className="ct-step ct-pay">PayPal Sandbox</div>
            <strong className="ct-total">${total}</strong>
          </div>
          {friends.map(person => <Friend key={person.name} person={person} />)}
          <Decisions />
        </div>
      </div>
    </div>
  </div>;
}
