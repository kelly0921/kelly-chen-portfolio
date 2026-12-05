import React from 'react';
import { availableTopics } from './portfolioData';

export function SpeakingTopics() {
  return (
    <section className="section-shell speaking-topics" aria-labelledby="speaker-topics">
      <h2 className="speaking-intro" id="speaker-topics">What I speak about</h2>
      <ul className="speaking-topic-list">
        {availableTopics.map(({ title, description, icon }) => <li key={title} className="speaking-conversation">
          <img src={'/assets/speaking/topic-icons/' + icon} width="224" height="224" alt="" loading="lazy" decoding="async" />
          <h3>{title}</h3>
          <p>{description}</p>
        </li>)}
      </ul>
    </section>
  );
}
