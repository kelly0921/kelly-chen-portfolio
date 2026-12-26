import React from 'react';
import { beamCashDemo } from './portfolioData';
import './beamcash-checkout.css';

const { seller, sign, empty, checkout, review, receipt, received } = beamCashDemo;

function SellerSign() {
  return (
    <>
      <div className="beam-placard">
        <strong>Scan to pay</strong>
        <span className="beam-code" style={{ backgroundImage: 'url(' + sign + ')' }} />
        <span>{seller}</span>
      </div>
      <div className="beam-stand" />
    </>
  );
}

function AmountScreens() {
  return <>
    <img src={empty} alt="" width="390" height="844" />
    <img className="beam-selected" src={checkout} alt="" width="390" height="844" />
  </>;
}

function BuyerPhone() {
  return (
    <div className="beam-phone">
      <div className="beam-screen">
        <div className="beam-camera">
          <div className="beam-camera-card"><SellerSign /></div>
          <div className="beam-target">
            <span className="beam-laser" />
          </div>
        </div>
        <div className="beam-checkout">
          <AmountScreens />
          <span className="beam-continue" />
        </div>
        <div className="beam-review">
          <img src={review} alt="" width="390" height="930" />
          <span className="beam-tap" />
        </div>
        <img className="beam-receipt" src={receipt} alt="" width="390" height="844" />
      </div>
    </div>
  );
}

export function BeamCashCheckout() {
  return (
    <div className="beam-scene" role="img"
      aria-label={`BeamCash test checkout. The buyer scans the QR code for ${seller}, chooses $10, reviews the order and makes a test payment. The buyer receives a paid receipt and Maria sees one confirmed $10 payment on her dashboard.`}>
      <div className="beam-steps" aria-hidden="true">
        <span>Scan the seller’s code</span>
        <span>Choose an amount</span>
        <span>Review the payment</span>
        <span>Payment confirmed</span>
        <span>Maria receives $10</span>
      </div>
      <div className="beam-desk" aria-hidden="true">
        <div className="beam-model">
          <div className="beam-sign"><SellerSign /></div>
          <BuyerPhone />
          <div className="beam-options">
            <AmountScreens />
            <span className="beam-tap" />
          </div>
          <div className="beam-summary">
            <img src={review} alt="" width="390" height="930" />
          </div>
          <svg className="beam-transfer" viewBox="0 0 100 40" fill="none" aria-hidden="true">
            <path d="M0 20 H100" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="50" cy="20" r="18" fill="currentColor" />
            <path className="beam-check" d="M42 20 L48 26 L59 14" pathLength="1"
              stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="beam-seller">
            <img src={received} alt="" width="390" height="844" />
            <span className="beam-payment-row" />
          </div>
        </div>
      </div>
      <div className="beam-caption" aria-hidden="true">
        <span>Scroll to follow the checkout ↓</span>
        <span>Scan → Choose $10 → Pay</span>
        <span>Test payment · No money moved</span>
      </div>
    </div>
  );
}
