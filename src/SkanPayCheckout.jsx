import React from 'react';
import { skanPayOrder } from './ProjectProfiles';
import './skanpay-checkout.css';

const { bill, voucher, balance } = skanPayOrder;
const money = amount => '$' + amount.toFixed(2);

// A decorative code for the illustration. It carries no link or payment data.
const modules = [
  '111111101001101111111', '100000100110001000001', '101110101110101011101',
  '101110100011001011101', '101110101001101011101', '100000101011001000001',
  '111111101010101111111', '000000001001000000000', '101011101101011011111',
  '110100010101110100100', '000011110111001111011', '011010000010011000101',
  '100110110110101110100', '000000001001010101001', '111111100110110111101',
  '100000101100001100111', '101110100011111001101', '101110101010010110100',
  '101110100101101101001', '100000100010111010101', '111111101100000111110',
].map((row, y) => [...row].map((bit, x) => bit === '1' ? 'M' + x + ' ' + y + 'h1v1h-1Z' : '').join('')).join('');

function Bean() {
  return <g transform="rotate(32)" fill="currentColor">
    <path d="M-3-23C-27-17-18 24 0 23 9 6-12 1-3-23Z" />
    <path d="M1-23C23-24 23 16 4 22 11 4-8-3 1-23Z" />
  </g>;
}

function Coffee() {
  return <svg className="sk-cup" viewBox="0 0 170 234">
    <defs>
      <linearGradient id="sk-paper">
        <stop stopColor="#e1c7a4" /><stop offset=".28" stopColor="#fff9e4" />
        <stop offset=".68" stopColor="#f7e6cc" /><stop offset="1" stopColor="#ca9f7d" />
      </linearGradient>
      <linearGradient id="sk-sleeve">
        <stop stopColor="#1f5b50" /><stop offset=".36" stopColor="#398877" /><stop offset="1" stopColor="#16473f" />
      </linearGradient>
    </defs>
    <ellipse cx="85" cy="217" rx="67" ry="10" fill="#713a233a" />
    <path d="M14 32H156L136 209Q135 225 34 215Q31 214 31 209Z" fill="url(#sk-paper)" />
    <path d="M14 32H156L154 52H16Z" fill="#6d3d2426" />
    <path d="M15 79Q85 84 155 79L146 174Q85 181 24 174Z" fill="url(#sk-sleeve)" />
    <g transform="translate(85 129)" color="#fff0c9"><circle r="32" fill="none" stroke="currentColor" opacity=".6" /><Bean /></g>
    <path d="M12 25 18 7Q85 1 152 7L158 25Z" fill="#364647" />
    <path d="M4 41 8 23Q85 18 162 23L166 41Q85 46 4 41Z" fill="#223435" />
    <path d="M17 26Q57 23 89 24" fill="none" stroke="#72817c" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

function Check({ x, y, scale = 1 }) {
  return <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}>
    <circle r="32" fill="#087358" />
    <path className="sk-tick" d="m-14 0 10 10 19-21" pathLength="1" fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
  </g>;
}

function Register() {
  return <svg className="sk-register" viewBox="0 0 400 356">
    <defs>
      <linearGradient id="sk-metal" x2="0" y2="1">
        <stop stopColor="#445c5b" /><stop offset=".6" stopColor="#273b3b" /><stop offset="1" stopColor="#122427" />
      </linearGradient>
    </defs>
    <ellipse cx="203" cy="337" rx="150" ry="15" fill="#733c2136" />
    <path d="M150 212H250L278 327H122Z" fill="url(#sk-metal)" />
    <path d="M148 235H252L263 280H137Z" fill="#09191e77" />
    <rect x="72" y="318" width="256" height="23" rx="9" fill="#182a2a" />
    <path d="M74 322Q76 317 88 313L135 301H265L312 313Q324 317 326 322Z" fill="#526661" />
    <rect x="3" y="8" width="394" height="249" rx="27" fill="#132424" />
    <rect x="3" y="2" width="394" height="246" rx="26" fill="url(#sk-metal)" stroke="#607775" strokeWidth="3" />
    <rect x="19" y="18" width="362" height="214" rx="13" fill="#fffdf1" />
    <g transform="translate(55 55) scale(.74)" color="#176353"><Bean /></g>
    <text x="81" y="64" fontSize="23" fontWeight="650">Café order</text>
    <text x="357" y="64" fontSize="24" textAnchor="end">{money(bill)}</text>
    <g className="sk-discount" fill="#087358">
      <text x="43" y="114" fontSize="23">Voucher</text>
      <text x="357" y="114" textAnchor="end" fontSize="24" fontWeight="650">−{money(voucher)}</text>
    </g>
    <path d="M42 139H358" stroke="#b7bdb2" strokeDasharray="6 5" strokeWidth="2" />
    <g fontSize="26" fontWeight="650">
      <text className="sk-due" x="43" y="194">Total</text>
      <g className="sk-settled" fill="#087358"><Check x={60} y={185} scale={.6} /><text x="91" y="194">Paid</text></g>
    </g>
    <g textAnchor="end" fontSize="42" fontWeight="700" letterSpacing="-1.8">
      <text className="sk-original" x="357" y="199">{money(bill)}</text>
      <text className="sk-discount" x="357" y="199">{money(balance)}</text>
    </g>
  </svg>;
}

function TapButton({ y, children, action }) {
  return <g transform={'translate(0 ' + y + ')'}>
    <g className={'sk-button sk-' + action}>
      <rect x="29" y="0" width="182" height="52" rx="15" fill="#065944" />
      <text x="120" y="33" fill="white" fontSize="18" fontWeight="650">{children}</text>
      <circle cx="186" cy="34" r="16" stroke="white" strokeWidth="2" fill="#ffffff66" />
    </g>
  </g>;
}

function Wallet() {
  return <g className="sk-wallet">
    <text x="120" y="88" fontSize="24" fontWeight="700" letterSpacing="-.8">My rewards</text>
    <g className="sk-pocket">
      <rect x="40" y="150" width="160" height="170" rx="12" fill="#b28b54" />
      <rect x="34" y="142" width="172" height="171" rx="12" fill="#efbe72" />
    </g>
    <g className="sk-ticket">
      <path d="M43 119H197Q211 119 211 133V235A10 10 0 0 0 211 255V291Q211 305 197 305H43Q29 305 29 291V255A10 10 0 0 0 29 235V133Q29 119 43 119" fill="url(#sk-green)" />
      <g transform="translate(120 151) scale(.7)" color="#ffe6a5"><Bean /></g>
      <path d="M45 245H195" stroke="#fff3ca" strokeDasharray="4 4" opacity=".7" />
      <g fill="#fff8df">
        <text x="120" y="222" fontSize="58" fontWeight="700" letterSpacing="-2">${voucher}</text>
        <text x="120" y="281" fontSize="18" fontWeight="600">Café voucher</text>
      </g>
      <path d="m62 156 3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM177 187l2 8 8 2-8 2-2 8-2-8-8-2 8-2Z" fill="#fdd28b" />
      <g className="sk-selected">
        <circle cx="194" cy="134" r="17" fill="#ffeab5" />
        <path d="m186 134 6 6 10-12" stroke="#105545" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </g>
    </g>
    <TapButton y={353} action="choose">Use voucher</TapButton>
  </g>;
}

function ShowCode() {
  return <g className="sk-code">
    <text x="120" y="99" fontSize="19" fontWeight="650">Show at register</text>
    <rect x="30" y="131" width="180" height="180" rx="12" fill="#fff" stroke="#c9dcd4" strokeWidth="2" />
    <path d={modules} transform="translate(46.5 147.5) scale(7)" fill="#132624" />
    <text x="120" y="358" fontSize="20" fontWeight="650" fill="#07694f">${voucher} voucher</text>
  </g>;
}

function Payment() {
  return <g className="sk-payment">
    <g className="sk-due">
      <text x="120" y="96" fontSize="21" fontWeight="650">Review payment</text>
    </g>
    <g className="sk-settled">
      <Check x={120} y={80} scale={.88} />
      <text x="120" y="139" fontSize="22" fontWeight="700" fill="#087358">Payment sent</text>
    </g>
    <g className="sk-summary" fontSize="17">
      <rect x="24" y="128" width="192" height="178" rx="12" fill="white" stroke="#d2dfd7" />
      <g textAnchor="start">
        <text x="36" y="165">Order</text><text x="36" y="207" fill="#087358">Voucher</text>
        <text className="sk-due" x="36" y="273" fontWeight="700">To pay</text>
        <text className="sk-settled" x="36" y="273" fontWeight="700">Paid</text>
      </g>
      <path d="M36 230H204" stroke="#b7bdb2" strokeDasharray="4 4" />
      <g textAnchor="end" fontWeight="600">
        <text x="204" y="165">{money(bill)}</text><text x="204" y="207" fill="#087358">−{money(voucher)}</text>
        <text x="204" y="275" fontSize="24" fontWeight="700">{money(balance)}</text>
      </g>
    </g>
    <g className="sk-due"><TapButton y={353} action="pay">Pay {money(balance)}</TapButton></g>
    <text className="sk-settled" x="120" y="392" fontSize="16">Paid by card</text>
  </g>;
}

function Reader() {
  return <>
    <g className="sk-reader">
      <path d="M108 54 165 60 199 195Q201 210 186 214L151 218Q141 218 137 204L119 131Q116 115 97 101Z" fill="#142729" />
      <path d="M108 84 130 95 118 126 105 122Z" fill="#ed7342" />
      <path d="M21 7H135Q170 7 182 40L190 72Q193 91 171 97L37 105Q17 105 11 88L0 36Q-5 7 21 7Z" fill="url(#sk-housing)" />
      <path d="M18 10H46L67 100 33 103Q17 103 13 86L2 36Q-4 12 18 10" fill="#182727" />
      <path d="M14 28H30L43 83H27Z" fill="#7e2923" />
      <path d="M18 33 30 79" stroke="#ff9176" strokeWidth="5" strokeLinecap="round" />
      <rect x="90" y="31" width="45" height="9" rx="4" fill="#79e5c7" />
      <path d="M89 71H158M91 80H160" stroke="#233539" strokeWidth="4" strokeLinecap="round" />
    </g>
    <path className="sk-beam" d="M282 221 38 139V303Z" fill="url(#sk-light)" />
    <path className="sk-laser" d="M38 140H202" stroke="#f83f33" strokeWidth="3" strokeLinecap="round" />
  </>;
}

function Shopper() {
  return <svg className="sk-phone" viewBox="0 0 240 464" textAnchor="middle">
    <defs>
      <linearGradient id="sk-green" x2="1" y2="1">
        <stop stopColor="#28866c" /><stop offset="1" stopColor="#044637" />
      </linearGradient>
      <linearGradient id="sk-housing" x2=".2" y2="1">
        <stop stopColor="#6b8588" /><stop offset=".25" stopColor="#425a5e" /><stop offset="1" stopColor="#203334" />
      </linearGradient>
      <linearGradient id="sk-light"><stop stopColor="#ff5843" stopOpacity=".09" /><stop offset="1" stopColor="#ff614d" stopOpacity=".72" /></linearGradient>
      <clipPath id="sk-glass"><rect x="10" y="10" width="220" height="444" rx="30" /></clipPath>
    </defs>
    <rect x="1.5" y="1.5" width="237" height="461" rx="38" fill="#112426" stroke="#677574" strokeWidth="3" />
    <g clipPath="url(#sk-glass)">
      <rect width="240" height="464" fill="#f7f8ef" />
      <Wallet /><ShowCode /><Payment />
      <rect x="87" y="18" width="66" height="16" rx="8" fill="#142226" />
      <rect x="86" y="437" width="68" height="5" rx="2.5" fill="#213737" />
    </g>
    <Reader />
  </svg>;
}

export function SkanPayCheckout() {
  return <div className="sk-scene" role="img"
    aria-label={`Illustrated SkanPay concept. A shopper selects a $${voucher} café voucher and shows the QR code on their phone. The cashier scans it, reducing a $${bill} order to $${balance}. The shopper pays the balance by card. No money moves.`}>
    <div className="sk-stage" aria-hidden="true">
      <div className="sk-awning" />
      <div className="sk-sign">
        <span>Choose a voucher</span>
        <span>Scan at the register</span>
        <span>Apply the ${voucher} voucher</span>
        <span>Pay the remaining ${balance}</span>
        <span>Paid in full</span>
      </div>
      <div className="sk-counter" />
      <div className="sk-set">
        <Coffee />
        <Register />
        <Shopper />
        <div className="sk-credit">−${voucher}</div>
      </div>
      <div className="sk-hint"><span>Scroll through checkout ↓</span><span>Concept demo · No money moved</span></div>
    </div>
  </div>;
}
