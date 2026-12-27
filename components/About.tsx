import React from 'react';

const es = [
  ['Empathy', 'We start by listening, so the work fits how you really live and work.'],
  ['Empowerment', 'You finish with something you can use yourself.'],
  ['Enlightenment', 'We explain what we’re doing and why, in plain words.'],
  ['Enlivenment', 'The work should feel alive. If it wouldn’t make you smile, we keep going.'],
];

const flow = [['F', 'or'], ['L', 'ove'], ['O', 'f'], ['W', 'hatever']];

const standards = [
  ['Customer passion', 'Your goals set the direction. We care how it turns out for you.'],
  ['Integrity', 'Clear prices, honest answers, and no surprises from start to finish.'],
  ['Speed', 'We move quickly without rushing the thinking.'],
  ['Synchronization', 'We get people, processes and tools working in the same rhythm.'],
  ['Communication', 'You hear from us in plain language, and you always know what’s next.'],
];

interface AboutProps {
  onNavigate: (id: string) => void;
  onProductsClick: () => void;
}

const About: React.FC<AboutProps> = ({ onNavigate, onProductsClick }) => {
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); onNavigate(id); };
  return (
    <main className="ep">
      <section className="ep-page-top">
        <div className="ep-wrap">
          <h1>Everything we do is for ease and flow.</h1>
          <p className="ep-lede">
            That line guides every project at Epiphany Unlimited. We call it the 4 E’s and FLOW, and here is what it means.
          </p>
        </div>
      </section>

      <section className="ep-lit ep-values">
        <div className="ep-wrap">
          <h2>The 4 E’s</h2>
          <dl>
            {es.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="ep-flow">
        <div className="ep-wrap ep-split">
          <h2 aria-label="FLOW: For Love Of Whatever">
            {flow.map(([a, b]) => <span key={a} aria-hidden="true"><b>{a}</b>{b}</span>)}
          </h2>
          <div>
            <p className="ep-lede">
              For love of whatever drives you: your family, your customers, your craft, or the reason you opened the doors.
            </p>
            <p>
              We ask about that first. It’s what makes your story yours, and it keeps the work pointed at what matters to you.
            </p>
          </div>
        </div>
      </section>

      <section className="ep-story">
        <div className="ep-wrap ep-split">
          <h2>Why I started this</h2>
          <div>
            <p>
              I’m Brian Ballentine. I spent more than 30 years in corporate IT, through restructures and rounds of
              layoffs. I started Epiphany Unlimited to build stability of my own, and to help other people do the same.
            </p>
            <p>
              As a process improvement consultant and Lean Six Sigma Green Belt, I look for what slows people down and
              fix the cause, not just the symptom. As a children’s book author, I look for the story. Your business needs both.
            </p>
          </div>
        </div>
      </section>

      <section className="ep-lit ep-values ep-values--five">
        <div className="ep-wrap">
          <h2>What you can expect from us</h2>
          <dl>
            {standards.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="ep-sample">
        <div className="ep-wrap ep-split">
          <h2>Passion + Focus + Follow Through = Success</h2>
          <div>
            <p>
              That’s how we move an idea to finished work. You bring the passion. We help with the focus and the follow through.
            </p>
            <div className="ep-actions">
              <a href="#contact" onClick={go('contact')} className="ep-btn">Tell us your story</a>
              <button type="button" className="ep-link" onClick={onProductsClick}>See our products</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
