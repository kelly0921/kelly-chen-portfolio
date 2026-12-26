import React, { useLayoutEffect, useRef, useState } from 'react';
import { mountWorkGallery } from './workReel';
import { linkedInArchive } from './portfolioData';
import { creatorAudience, selectedPostEvidence } from './creatorAudience';
import { rememberSectionLink } from './siteRouting';
import './creator-evidence.css';
import './selected-work.css';

export const collaborationEmail = 'mailto:kellychenmeiyi@gmail.com?subject=Content%20collaboration';

const selections = [
  {
    id: 'founder', type: 'Founder essay', date: 'Aug 17, 2026',
    headline: 'Is going slower a risk?',
    caption: 'AI makes it easier to build fast. What would I miss by rushing to start a company?',
    title: 'Different classrooms: Is going slower a risk?',
    detail: 'Hearing founders in New York talk about moving fast made me wonder what working inside an established company can teach you before starting your own.',
    asset: '/assets/content/founder-summit.webp', alt: 'Kelly beside the Forbes Under 30 Summit sign.',
    link: 'Read the essay', href: 'https://www.linkedin.com/posts/kellychen0921_artificialintelligence-entrepreneurship-activity-7495139888602910722-TUqf',
  },
  {
    id: 'ai-guide', type: 'ApplyFirst Finds', date: 'Nov 30, 2026',
    headline: 'Four paths into AI',
    caption: 'I compared four programs, from paid AI consulting to a free ten-week course.',
    title: 'Four ways to get hands-on with AI',
    detail: 'I compared paid work helping small businesses adopt AI, an engineering course, and two project-based programs. I laid out who each one serves and the time it asks of them.',
    asset: '/assets/content/applied-ai-guide.webp', alt: 'Kelly’s published comparison of OpenWorks, CodePath, Break Through Tech, and Data Diplomats.',
    link: 'Read the comparison', href: 'https://www.linkedin.com/posts/kellychen0921_ai-appliedai-careeropportunities-share-7533105444001624064-7LU9',
  },
  {
    id: 'shpe', type: 'Conference journal', date: 'Nov 3, 2026',
    headline: 'Going solo to SHPE',
    caption: 'I arrived alone. A coffee chat, a boba meetup and an unplanned dinner changed that.',
    title: 'The conversations I brought home from SHPE',
    detail: 'I arrived alone. A coffee chat, a boba meetup, and an unplanned dinner with student leaders changed how I experienced my first SHPE convention.',
    asset: '/assets/content/shpe-conversations.webp', alt: 'Conference attendees gathered around a long table at SHPE, from Kelly’s published recap.',
    link: 'Read the reflection', href: 'https://www.linkedin.com/posts/kellychen0921_shpe2026-codepath-studentleadership-activity-7523493065743978496-dS02',
  },
  {
    id: 'resume', type: 'Annotated résumé', date: 'Sep 30, 2026',
    headline: 'Behind a résumé bullet',
    caption: 'I used a library I built at Visa to show how one résumé bullet can shape an interview.',
    title: 'The decisions behind my résumé',
    detail: 'I used the reusable library I built at Visa to show how an engineering résumé can lead to a real interview question. Why did several applications need the same code, and which decisions were mine?',
    asset: '/assets/content/resume-breakdown.webp', alt: 'Kelly’s résumé with three numbered margin notes beside experience, leadership, and affiliations.',
    link: 'Read the breakdown', href: 'https://www.linkedin.com/posts/kellychen0921_resumetips-softwareengineering-earlycareer-share-7510171993921495041-WlZF',
  },
  {
    id: 'radar', type: 'Recruiting Radar', date: 'Sep 4, 2026',
    headline: 'A recruiting calendar',
    caption: 'I put six recruiting sessions and four program deadlines on one calendar.',
    title: 'Recruiting Radar, September 2026',
    detail: 'Six recruiting sessions and four program deadlines, with advice on how to follow up.',
    asset: '/assets/content/radar-preview.webp', full: '/assets/content/recruiting-radar-post-media.png',
    alt: 'Recruiting Radar roundup of six recruiting sessions and four programs with deadlines in fall 2026.',
    link: 'Read the roundup', href: 'https://www.linkedin.com/posts/kellychen0921_applyfirstfinds-internships-earlycareers-activity-7501715771237122048-XVtY',
    evidenceUrl: 'https://www.linkedin.com/posts/kellychen0921_applyfirstfinds-internships-earlycareers-share-7501712366179393536-tzRY',
  },
];

const contentTopics = [
  {
    title: 'Technology, AI & Industry',
    icon: 'microchip.webp',
    description: 'New companies, AI tools I’ve tried, and how they change the work people do.',
  },
  {
    title: 'Building & Entrepreneurship',
    icon: 'building-blocks.webp',
    description: 'The product and business decisions I make while testing an idea.',
  },
  {
    title: 'Careers & Professional Growth',
    icon: 'compass.webp',
    description: 'The trade-offs behind career moves and the skills worth developing next.',
  },
  {
    title: 'Opportunities Worth Exploring',
    icon: 'tickets.webp',
    description: 'Fellowships, builder programs, and industry events, with enough detail to judge the fit.',
  },
  {
    title: 'People, Communities & Experiences',
    icon: 'coffee-cups.webp',
    description: 'People I meet at conferences and meetups, and what I learn from them.',
  },
];

const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
const numberFormat = new Intl.NumberFormat('en-US');
const dateLabel = iso => dateFormat.format(new Date(iso));
const periodLabel = (start, end) => dateFormat.formatRange(new Date(start), new Date(end));

function PostResult({ evidence }) {
  if (!evidence) return null;
  const period = evidence.asOf ? 'as of ' + dateLabel(evidence.asOf) : periodLabel(evidence.start, evidence.end);
  return <p className="creator-post-evidence"><strong>{numberFormat.format(evidence.count)} {evidence.metric}</strong> <span>{period}</span></p>;
}

function PostReader({ item, onDismiss }) {
  const modal = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  useLayoutEffect(() => {
    const dialog = modal.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return <dialog ref={modal} className="doc-reader" aria-labelledby="doc-heading"
    onCancel={onDismiss} onClick={event => { if (event.target === event.currentTarget) onDismiss(); }}>
    <header>
      <h2 id="doc-heading">{item.title}</h2>
      <button type="button" className="doc-fit" onClick={() => setZoomed(!zoomed)}>
        {zoomed ? 'Fit to screen' : 'Enlarge'}
      </button>
      <button type="button" className="doc-close" onClick={onDismiss}>Close ×</button>
    </header>
    <div className={'doc-pan' + (zoomed ? ' enlarged' : '')} role="region" aria-label="Document view" tabIndex={0}>
      <img src={item.full || item.asset} alt={item.alt} onClick={() => setZoomed(!zoomed)} />
    </div>
    <footer>
      <p>{item.detail}</p>
      <a className="creator-link" href={item.href} target="_blank" rel="noreferrer">{item.link} ↗</a>
    </footer>
  </dialog>;
}

function SelectedWork() {
  const section = useRef(null);
  const [current, setCurrent] = useState(null);
  const source = useRef(null);
  useLayoutEffect(() => mountWorkGallery(section.current), []);

  function dismiss() {
    setCurrent(null);
    source.current?.focus({ preventScroll: true });
  }

  return <div className="print-run">
    <section ref={section} className="section-shell creator-selections" id="selected-writing" tabIndex={-1} aria-labelledby="selected-work-title">
      <div className="creator-selection-heading">
        <h2 id="selected-work-title">Selected work</h2>
        <a className="creator-link" href={linkedInArchive} target="_blank" rel="noreferrer">More on LinkedIn <span aria-hidden="true">↗</span></a>
      </div>
      <div className="work-window">
        <div className="work-track">
          <div className="print-clip" role="region" aria-labelledby="selected-work-title">
            <div className="creator-spread" id="post-prints">
              {selections.map(item => <article className={'creator-sample sample-' + item.id} key={item.id}>
                <figure>
                  <button type="button" className="inspect" aria-haspopup="dialog" aria-label={'Enlarge ' + item.headline}
                    onClick={event => { source.current = event.currentTarget; setCurrent(item); }}>
                    <img src={item.asset} alt={item.alt} decoding="async" draggable={false} />
                    <span className="more-image" aria-hidden="true">
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 4h6v6m0-6-6.5 6.5M10 20H4v-6m0 6 6.5-6.5" />
                      </svg>
                    </span>
                  </button>
                </figure>
                <div className="creator-sample-copy">
                  <p className="creator-category">{item.type} <span>· {item.date}</span></p>
                  <h3><a href={item.href} target="_blank" rel="noreferrer" aria-label={item.headline + ' on LinkedIn'}>{item.headline}<span aria-hidden="true">↗</span></a></h3>
                  <p className="creator-description">{item.caption}</p>
                  <PostResult evidence={selectedPostEvidence[item.evidenceUrl || item.href]} />
                </div>
              </article>)}
            </div>
          </div>
        </div>
      </div>
      <div className="print-tools">
        <p className="creator-resource-aside" id="available-resources" tabIndex={-1}>
          <a className="creator-link" href="#community-resources">Conference and mentoring resources <span aria-hidden="true">→</span></a>
        </p>
        <div className="print-controls">
          <span className="print-counter" role="status" aria-atomic="true" />
          <span className="print-bar" aria-hidden="true"><i /></span>
          <button type="button" aria-label="Previous posts" aria-controls="post-prints">←</button>
          <button type="button" aria-label="Next posts" aria-controls="post-prints">→</button>
        </div>
      </div>
    </section>
    {current && <PostReader item={current} onDismiss={dismiss} />}
  </div>;
}

function ContentTopics() {
  return <section className="section-shell creator-topics" aria-labelledby="content-topics-title">
    <h2 id="content-topics-title">What I write about</h2>
    <p className="creator-topic-intro">These are the subjects I keep coming back to and the ones I want to explore next.</p>
    <ul className="creator-topic-spread" role="list">
      {contentTopics.map(({ title, description, icon }) => <li key={title}>
        <img src={'/assets/content/topic-icons/' + icon} alt="" width="224" height="224" loading="lazy" decoding="async" />
        <div><h3>{title}</h3><p>{description}</p></div>
      </li>)}
    </ul>
  </section>;
}

function AudienceSnapshot() {
  const { periodStart, periodEnd, followerDate, followers, impressions, membersReached } = creatorAudience;
  return <section id="audience-overview" tabIndex={-1} className="section-shell creator-snapshot" aria-labelledby="creator-snapshot-title" onClick={rememberSectionLink}>
    <div className="creator-snapshot-heading">
      <h2 id="creator-snapshot-title">LinkedIn audience</h2>
      <a className="creator-link" href="#audience-details">Audience breakdown <span aria-hidden="true">↓</span></a>
    </div>
    <dl>
      <div><dt>Followers</dt><dd>{numberFormat.format(followers)}</dd></div>
      <div><dt>Unique members reached</dt><dd>{numberFormat.format(membersReached)}</dd></div>
      <div><dt>Post impressions</dt><dd>{numberFormat.format(impressions)}</dd></div>
    </dl>
    <p>Followers as of <time dateTime={followerDate}>{dateLabel(followerDate)}</time>. Reach and impressions over 90 days · {periodLabel(periodStart, periodEnd)}.</p>
  </section>;
}

function AudienceEvidence() {
  const { periodStart, periodEnd, followerDate, saves, sends, demographics } = creatorAudience;
  return <section id="audience-details" tabIndex={-1} className="section-shell creator-evidence" aria-labelledby="creator-audience">
    <div className="creator-reach">
      <h2 id="creator-audience">Who reads my work</h2>
      <p className="creator-period">90 days on LinkedIn · {periodLabel(periodStart, periodEnd)}</p>
      <dl>
        <div><dt>Post saves</dt><dd>{numberFormat.format(saves)}</dd></div>
        <div><dt>Post sends</dt><dd>{numberFormat.format(sends)}</dd></div>
      </dl>
    </div>
    <div className="creator-audience-mix">
      <p><strong>Audience profile</strong><br /><span>Follower snapshot · <time dateTime={followerDate}>{dateLabel(followerDate)}</time></span></p>
      <table aria-label="LinkedIn follower and post-viewer demographics">
        <thead><tr><th scope="col">Characteristic</th><th scope="col">Followers</th><th scope="col">Post viewers</th></tr></thead>
        <tbody>{demographics.map(row => <tr key={row.label}><th scope="row">{row.label}</th><td>{row.followers}%</td><td>{row.viewers}%</td></tr>)}</tbody>
      </table>
    </div>
    <details>
      <summary>How LinkedIn counts these figures</summary>
      <p>Reach counts distinct members over the full 90 days. Impressions count displays, including repeat views. Saves and sends count actions across my posts.</p>
      <p>Reach, impressions, and demographics come from my LinkedIn creator export. Saves and sends come from the engagement breakdown for the same UTC dates. The follower column describes the dated follower snapshot. The viewer column describes people who saw my posts during the reporting period. A person can appear in several rows.</p>
    </details>
  </section>;
}

function Collaboration() {
  return (
    <section className="section-shell community-invitation creator-invitation" id="partnerships" tabIndex={-1} aria-labelledby="creator-collaboration">
      <div className="invitation-copy">
        <h2 id="creator-collaboration">Let’s <span>collaborate</span></h2>
        <p>I’d love to test your tool on a real project, write a series as we build a prototype, or co-host a conversation and turn it into a practical guide.</p>
      </div>
      <div>
        <a className="initiative-interest" href={collaborationEmail}>Email me your idea <span aria-hidden="true">↗</span></a>
        <p>Tell me who you’d like to reach and what you’d like them to learn.</p>
      </div>
    </section>
  );
}

export function CreatorPortfolio() {
  return <>
    <AudienceSnapshot />
    <ContentTopics />
    <SelectedWork />
    <AudienceEvidence />
    <Collaboration />
  </>;
}
