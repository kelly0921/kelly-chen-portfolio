import React, { useRef, useState } from 'react';
import { conferencePlannerProduct, projectActions, projects } from './portfolioData';
import { projectProfiles } from './ProjectProfiles';
import { NotePreview, PocketBook, worksheet } from './NotePreview';
import { AlertDelivery, CohortPlan } from './NoteMotion';
import './community-notes.css';

const applyFirstMark = projects.find(project => project.slug === 'applyfirst').mark.src;
const email = projectProfiles.applyfirst.screens.find(screen => screen.label === 'Email');

function ApplyFirstNote() {
  const { primaryHref, secondaryHref } = projectActions.ApplyFirst;
  const [preview, setPreview] = useState(null);
  const trigger = useRef(null);

  function open(event, name) {
    trigger.current = event.currentTarget;
    setPreview(name);
  }

  return (
    <>
      <section id="community-resources" tabIndex={-1} aria-labelledby="community-resource-title">
        <header>
          <h2 id="community-resource-title">
            <img src={applyFirstMark} width="44" height="44" alt="" />ApplyFirst
          </h2>
          <span className="community-credit">Private beta</span>
        </header>
        <article>
          <h3>Program alerts</h3>
          <p>I built ApplyFirst to check official sources and email you when a program matching your class year and interests opens.</p>
          <AlertDelivery onOpen={event => open(event, 'email')} />
          <div className="beta-actions">
            <a className="beta-waitlist" href={primaryHref}>Join the waitlist <span aria-hidden="true">↗</span></a>
            <a href={secondaryHref}>Project story <span aria-hidden="true">→</span></a>
          </div>
        </article>
        <article className="playbook-note">
          <PocketBook onOpen={event => open(event, 'book')} />
          <div>
            <h3>Conference planning</h3>
            <p>I’m building a conference comparison tool for ApplyFirst. For now, use my playbook to plan funding, meetings and follow-ups.</p>
            <a href={worksheet} target="_blank" rel="noreferrer">Open the worksheet <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <details className="campus-affiliations">
          <summary>Request the free kit or full planner</summary>
          <a href={conferencePlannerProduct.secondaryCta.href}>Request the free lite kit <span aria-hidden="true">↗</span></a>
          <a href={conferencePlannerProduct.primaryCta.href}>Request the full planner <span aria-hidden="true">↗</span></a>
        </details>
        <a className="community-mentor-link" href="#community-mentoring">Explore mentoring <span aria-hidden="true">↑</span></a>
      </section>
      {preview && <NotePreview email={preview === 'email' ? email : null} onClose={() => {
        setPreview(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </>
  );
}

export function CommunityNotes() {
  return (
    <div className="section-shell community-notes">
      <section id="community-mentoring" tabIndex={-1} aria-labelledby="mentoring-title">
        <header>
          <h2 id="mentoring-title">Mentoring</h2>
        </header>
        <article className="mentoring-role" aria-labelledby="codepath-role">
          <h3 id="codepath-role">CodePath</h3>
          <p className="community-credit">Tech Fellow · Sep 2024 – May 2025</p>
          <p>For interview prep, I coached students to explain their thinking as they solved data structures and algorithms problems.</p>
        </article>
        <article className="mentoring-role" aria-labelledby="accelerator-role">
          <h3 id="accelerator-role"><a className="accelerator-title" href="https://recruiting-accelerator-apply.pages.dev/" target="_blank" rel="noreferrer">
            Recruiting Season Accelerator <span aria-hidden="true">↗</span>
          </a></h3>
          <p className="community-credit">Mentor and organizer · Fall 2026</p>
          <CohortPlan />
          <p>I built the plan around one-on-one sessions and individual résumé feedback.</p>
          <div className="cohort-status">
            Applications closed for the first cohort.
            <a href="https://recruiting-accelerator-apply.pages.dev/interest">Join the future-cohort list <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        <details className="campus-affiliations">
          <summary>Earlier campus involvement <span>· 2023–2025</span></summary>
          <p>I shared opportunities as a Visa campus ambassador and took part in LehighSiliconValley in 2024. Through CSBA, NCWIT, AnitaB.org, and MLH, I met other students trying out ideas in tech and entrepreneurship.</p>
        </details>
      </section>
      <ApplyFirstNote />
    </div>
  );
}
