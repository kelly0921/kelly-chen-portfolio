import React from 'react';
import './writeguard-comparison.css';

function Receipt({ stamp }) {
  return (
    <span className={'wg-slip' + (stamp === 'Duplicate' ? ' wg-second' : '')}>
      <svg viewBox="0 0 100 120" fill="none">
        <path fill="#fff9eb" d="M0 3Q0 0 3 0H97Q100 0 100 3V119L95 115 90 119 85 115 80 119 75 115 70 119 65 115 60 119 55 115 50 119 45 115 40 119 35 115 30 119 25 115 20 119 15 115 10 119 5 115 0 119Z" />
        <text x="50" y="23" textAnchor="middle" fill="#473e4b" fontFamily="monospace" fontWeight="bold" fontSize="13" letterSpacing="1.4">REFUND</text>
        <path d="M10 32H90M10 80H90" stroke="#a39a91" strokeDasharray="3 3" />
        <path d="M13 44H59M72 44H87M13 55H44M72 55H87M13 66H51M72 66H87" stroke="#ded6ca" strokeWidth="4" strokeLinecap="round" />
        <path d="M13 89V105M17 89V105M26 89V105M34 89V105M39 89V105M49 89V105M58 89V105M65 89V105M76 89V105M82 89V105M87 89V105" stroke="#493f4d" strokeWidth="2" />
        <path d="M21 89V105M30 89V105M44 89V105M54 89V105M70 89V105M80 89V105" stroke="#493f4d" strokeWidth="3" />
      </svg>
      {stamp && <span className="wg-stamp">{stamp}</span>}
    </span>
  );
}

function RefundLane({ guarded }) {
  return (
    <div className={guarded ? 'wg-path wg-guarded' : 'wg-path wg-retry'}>
      <h4>{guarded ? 'With WriteGuard' : 'Blind retry'}</h4>
      <p>{guarded ? 'Checks the provider first' : 'Sends the refund again'}</p>
      <div className="wg-receipts" aria-hidden="true">
        {guarded ? (
          <>
            <Receipt stamp="Verified" />
            <span className="wg-scan" />
          </>
        ) : (
          <>
            <Receipt />
            <Receipt stamp="Duplicate" />
          </>
        )}
      </div>
      <strong>{guarded ? '1 refund' : '2 refunds'}</strong>
    </div>
  );
}

export function WriteGuardComparison({ heading }) {
  return (
    <div className="wg-comparison" role="group" aria-labelledby="wg-scenario">
      <h3 id="wg-scenario">{heading}</h3>
      <div className="wg-fork" aria-hidden="true">
        <svg viewBox="0 0 200 50" preserveAspectRatio="none" fill="none">
          {['M100 1 V12 Q100 25 94 25 H6 Q1 25 1 38 V49',
            'M100 1 V12 Q100 25 106 25 H194 Q199 25 199 38 V49'].map(d => (
            <g key={d}>
              <path d={d} />
              <path className="wg-trace" d={d} />
            </g>
          ))}
        </svg>
        <svg viewBox="0 0 32 32" className="wg-timeout" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="16" cy="16" r="13" />
          <path d="M16 8V16L22 19" strokeLinecap="round" />
        </svg>
      </div>
      <div className="wg-lanes">
        <RefundLane guarded={false} />
        <RefundLane guarded />
        <span className="wg-guide" aria-hidden="true">
          Scroll to compare
          <svg viewBox="0 0 16 20" width="14" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 1V18M2 12L8 18L14 12" />
          </svg>
        </span>
      </div>
    </div>
  );
}
