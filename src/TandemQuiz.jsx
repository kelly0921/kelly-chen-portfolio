import React from 'react';
import { tandemArt } from './ProjectProfiles';
import './tandem-quiz.css';

// A condensed replay of the four scored fields in Tandem's local prototype.
// The original form and the result from this run follow in Inside Tandem.
const questions = [
  {
    prompt: 'Where are you in your career?',
    options: ['Stable and growing', 'Building something', 'Scaling fast'],
    choice: 1,
  },
  {
    prompt: 'How much risk feels right?',
    options: ['Low risk / stability first', 'Moderate risk', 'High risk / high upside'],
    choice: 2,
  },
  {
    prompt: 'What’s your usual rhythm?',
    options: ['Startup chaos', 'Predictable weekdays', 'Social NYC schedule'],
    choice: 0,
  },
  {
    prompt: 'What draws you to a partner?',
    options: ['Adventurous', 'Emotionally grounded', 'Creative'],
    choice: 1,
  },
];

function Question({ question: { prompt, options, choice }, index }) {
  return <div className="td-question" style={{ '--index': index }}>
    <strong>{prompt}</strong>
    {options.map((option, i) => (
      <div className="td-option" key={option} data-choice={i === choice}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="m5 12 4.5 4.5L19 7" />
        </svg>
        {option}
        {i === choice && <svg className="td-pointer" viewBox="0 0 32 36" stroke="white" strokeWidth="2" strokeLinejoin="round">
          <path d="M3 2 28 18 17 20 23 31 17 34 11 23 4 31Z" />
        </svg>}
      </div>
    ))}
  </div>;
}

export function TandemQuiz() {
  return <div className="td-scene" role="img" aria-label="In this sample Ambition Archetype quiz, Nina is building something, accepts high risk for high upside, lives with startup chaos and wants an emotionally grounded partner. She gets Builder, one of Tandem’s six archetypes.">
    <div className="td-stage" aria-hidden="true">
      <img className="td-cafe" src={tandemArt.cafe} alt="" />
      <div className="td-deck">
        <div className="td-card td-quiz">
          <div className="td-brand">
            <img src={tandemArt.mark} alt="" />
            Ambition Archetype Quiz
          </div>
          <div className="td-progress">
            {questions.map(({ prompt }, i) => <i key={prompt} style={{ '--index': i }} />)}
          </div>
          <div className="td-prompts">
            {questions.map((question, i) => <Question key={question.prompt} question={question} index={i} />)}
          </div>
        </div>
        <div className="td-card td-result">
          <span>Nina’s Ambition Archetype</span>
          <strong>Builder</strong>
          <img src={tandemArt.builder} alt="" />
          <div>Nina likes the chaos of starting something new. In a partner, she values steadiness.</div>
        </div>
      </div>
      <div className="td-hint">Scroll through Nina’s answers ↓</div>
    </div>
  </div>;
}
