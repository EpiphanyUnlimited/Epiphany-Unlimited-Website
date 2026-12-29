import React, { useEffect, useRef } from 'react';
import ContactForm from './ContactForm';
import FormDemo from './FormDemo';
import ShopScene from './ShopScene';

const exchange = [
  ['A conversation about how you started', 'Storyboard presentations, short videos for social media, or both'],
  ['A box of old photos', 'An illustrated book or coloring pages'],
  ['Notes, menus, manuals and emails', 'A website and voice agent that can answer questions'],
  ['What only you know how to do', 'Guides and training your team can follow'],
];

const pieces = [
  'Short video', 'Storyboard', 'Picture book', 'Coloring pages', 'Website', 'Voice agent',
  'Process map', 'Photo makeover', 'Email replies', 'Training video',
];

const steps = [
  ['Talk', 'One recorded conversation, in person or online.'],
  ['Gather', 'You share photos, documents and anything else that tells the story.'],
  ['Approve', 'We organize it into your Story Vault. You check the facts before we make anything.'],
  ['Publish', 'We create the finished pieces, and you approve each one.'],
];

const news = [
  ['December 2026', 'Raven is ready for clients', 'Raven is the software behind our Company Brain service. It gives your team one place to ask how things are done.'],
  ['December 2026', 'Use it, or own it', 'Use the finished pieces in your marketing, or pay about a third more and we transfer our rights and the editable files to you.'],
  ['August 2026', 'Colorable and FormWiz reach version 1.0', 'Both Android apps are on Google Play. Colorable includes a Kids Mode that needs no account.'],
  ['July 2026', 'We put Raven to work on ourselves', 'The first version went live with our own company’s notes before we offered it to anyone else.'],
];

const rights = [
  ['First video', '$750', '$1,000'],
  ['Story packages', 'From $2,400', 'From $3,200'],
  ['Website with voice agent', 'From $5,900, plus $350 a month', 'From $7,900, plus $350 a month'],
];

const faqs = [
  ['I don’t have anything organized. Is that a problem?', 'No. That’s the reason to call us. Bring what you have.'],
  ['Can I order just one thing?', 'Yes. Every service is available à la carte. Tell us the piece you need and we’ll quote it after a short consultation. The more you order, the lower the price per piece.'],
  ['Will it look like AI made it?', 'We build around your real voice, photos and people. You approve everything before it’s published.'],
  ['Who owns the finished work?', 'You choose. The standard price lets you use the finished pieces in your own marketing for as long as you like. For about a third more, we transfer our rights and the editable files to you. Your own story, photos and recordings are always yours. A Company Brain runs on our software, which we license to you, so that part stays ours.'],
  ['What happens to my photos and recordings?', 'We use them only for your project, and we delete them whenever you ask.'],
  ['What does it cost?', 'Your first finished video starts at $750. Story packages start at $2,400. A website with a voice agent starts at $5,900, plus $350 a month. Single pieces and larger orders are quoted after a consultation. You always see the price before we start.'],
];

/** Plays once: a scrambled shape resolves into the lit bulb. Shows the final still if motion is reduced. */
const Bulb: React.FC = () => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.src = '/media/bulb.mp4';
    v.play().catch(() => v.removeAttribute('src'));
  }, []);
  return <video ref={ref} className="ep-bulb" poster="/media/bulb.webp" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />;
};

interface HomeProps {
  onNavigate: (id: string) => void;
  onAboutClick: () => void;
  onProductsClick: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onAboutClick, onProductsClick }) => {
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); onNavigate(id); };
  const SampleButton = () => (
    <a href="#contact" onClick={go('contact')} className="ep-btn">Get a free story sample</a>
  );

  return (
    <main className="ep" id="top">
      <section className="ep-hero">
        <div className="ep-wrap ep-hero__grid">
          <div className="ep-hero__copy">
            <h1>Your story and <span className="whitespace-nowrap">know-how</span> are in your head. We put them to work.</h1>
            <p className="ep-lede">
              It starts with one recorded conversation. We turn your story into videos, books and social posts that
              sound like you. When you’re ready, we set up AI tools that answer customers’ questions and help your
              team find what they need.
            </p>
            <div className="ep-actions">
              <SampleButton />
              <a href="#work" onClick={go('work')} className="ep-link">See our work</a>
            </div>
          </div>
          <Bulb />
        </div>
      </section>

      <section className="ep-lit ep-exchange">
        <div className="ep-wrap">
          <h2>What goes in, what comes out</h2>
          <table>
            <thead><tr><th scope="col">You bring</th><th scope="col">You get</th></tr></thead>
            <tbody>
              {exchange.map(([a, b]) => <tr key={a}><td><span>{a}</span></td><td>{b}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>

      <section id="services" className="ep-services">
        <div className="ep-wrap">
          <h2>Services</h2>
          <article className="ep-lead">
            <h3>Story to Content</h3>
            <div>
              <p>
                Your history is marketing no competitor can copy. We record your story, organize it, and turn it
                into short videos, social posts, storyboards or an illustrated book.
              </p>
              <p className="ep-fit">Good for family businesses, local shops, and founders with a story worth telling.</p>
            </div>
          </article>
          <div className="ep-lead ep-lead--second">
            <h3>Put your <span className="whitespace-nowrap">know-how</span> to work</h3>
            <div>
              <p>
                When you’re ready, we set up AI tools that use what you and your team already know. Our founder,
                Brian Ballentine, spent more than 30 years in corporate IT and is a Lean Six Sigma Green Belt, so we
                look at how the work gets done before we add any technology.
              </p>
            </div>
          </div>
          <div className="ep-trio">
            <article>
              <h4>Talking Website</h4>
              <p>
                A website with motion, personality and a voice agent that answers visitors’ questions, even when
                you’re busy with a customer. It answers from information you’ve approved, and passes the rest to you.
              </p>
              <p className="ep-fit">Good for businesses that miss calls or answer the same questions every day.</p>
            </article>
            <article>
              <h4>Company Brain</h4>
              <p>
                We gather what your team knows into one place people can ask. We sit down with your staff, map how
                the work gets done, and give each process an owner and a review date.
              </p>
              <p className="ep-fit">Good for teams that depend on one person’s memory, or train new people often.</p>
            </article>
            <article>
              <h4>Custom Apps</h4>
              <p>
                When a service becomes part of how you run your business, we can build it into an app of your own.
                We’ve built and published two of our own: Colorable and FormWiz.
              </p>
              <p className="ep-fit">Good for businesses that repeat the same task and have outgrown spreadsheets or paper.</p>
            </article>
          </div>

          <div className="ep-carte">
            <div>
              <h3>Need just one piece? Order à la carte.</h3>
              <p>
                You don’t have to buy a package. Prices are set in a short consultation, because they depend on volume:
                the more you order, the lower the price per piece.
              </p>
              <a href="#contact" onClick={go('contact')} className="ep-link">Ask about a single piece</a>
            </div>
            <ul>{pieces.map(p => <li key={p}>{p}</li>)}</ul>
          </div>

        </div>
      </section>

      <section id="how-it-works" className="ep-how">
        <div className="ep-wrap">
          <h2>How it works</h2>
          <ol>
            {steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="work" className="ep-lit ep-work">
        <div className="ep-wrap">
          <h2>Our work</h2>
          <div className="ep-work__grid">
            <article>
              <ShopScene />
              <p className="ep-caption">Our illustration of the idea. Drag to compare.</p>
              <h3>Colorable</h3>
              <p>Turns your photos into coloring pages you can color on screen or print as a book.</p>
              <a className="ep-link" href="https://play.google.com/store/apps/details?id=com.magiccoloringbook.colorable" target="_blank" rel="noopener noreferrer">Get Colorable on Google Play</a>
            </article>
            <article>
              <FormDemo />
              <h3>FormWiz</h3>
              <p>Fills in PDF forms by asking you questions out loud.</p>
              <a className="ep-link" href="https://play.google.com/store/apps/details?id=com.epiphanyunlimited.formwiz" target="_blank" rel="noopener noreferrer">Get FormWiz on Google Play</a>
            </article>
          </div>

          <div className="ep-books">
            <article className="ep-book">
              <img src="/media/dinosaurs-cover.webp" width={886} height={581} loading="lazy" alt="Cover of Dinosaurs Are Never Out of Style: a crocheted pterodactyl flying over a jungle" />
              <h3>Dinosaurs Are Never Out of Style</h3>
              <p className="by">A children’s book by Brian Ballentine</p>
              <p>
                Follows P. Terrence Dactyl, a pterodactyl stylist who stages a Grand Mesozoic Fashion Show and helps
                his fellow dinosaurs see that what makes them different is what makes them fabulous.
              </p>
              <a className="ep-link" href="https://www.amazon.com/dp/B0HFMFHG64" target="_blank" rel="noopener noreferrer">See the dinosaur book on Amazon</a>
            </article>
            <article className="ep-book">
              <img src="/media/unicorn-cover.webp" width={900} height={675} loading="lazy" alt="Cover of Legend of the Cowprint Unicorn: a black and white spotted unicorn beside a stream" />
              <h3>Legend of the Cowprint Unicorn</h3>
              <p className="by">A children’s book by Brian Ballentine</p>
              <p>
                Teased for looking different, a young unicorn named Clover discovers that what sets her apart is what
                makes her magical, in a heartwarming picture book for ages 3–8 about kindness and self-acceptance.
              </p>
              <a className="ep-link" href="https://www.amazon.com/dp/B0HFR4SYCF" target="_blank" rel="noopener noreferrer">See the unicorn book on Amazon</a>
            </article>
          </div>
          <p className="ep-more"><button type="button" className="ep-link" onClick={onProductsClick}>See all our products</button></p>
        </div>
      </section>

      <section id="whats-new" className="ep-news">
        <div className="ep-wrap ep-split">
          <div>
            <h2>What’s new</h2>
            <p className="ep-more"><button type="button" className="ep-link" onClick={onProductsClick}>See Raven and our apps</button></p>
          </div>
          <ul>
            {news.map(([when, title, text]) => (
              <li key={title}><p className="when">{when}</p><h3>{title}</h3><p>{text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ep-people">
        <div className="ep-wrap ep-split">
          <div>
            <h2>Real people, with AI behind the scenes</h2>
            <p className="ep-lede">We use AI to do the production work faster. The voices, faces and facts stay yours.</p>
          </div>
          <ul>
            <li><strong>68%</strong> of consumers say featuring real people helps a video feel authentic. <a href="https://www.demandgenreport.com/industry-news/news-brief/making-impactful-videos-in-the-age-of-ai/51620/" target="_blank" rel="noopener noreferrer">Animoto survey, 2026</a></li>
            <li><strong>83%</strong> say they have bought something after watching a brand video. <a href="https://www.demandgenreport.com/industry-news/news-brief/making-impactful-videos-in-the-age-of-ai/51620/" target="_blank" rel="noopener noreferrer">Animoto survey, 2026</a></li>
            <li><strong>Half</strong> of small and midsize businesses surveyed already work with an outside partner on AI. <a href="https://www.globenewswire.com/news-release/2026/08/27/3352087/0/en/gtia-reports-smbs-are-taking-a-slow-and-steady-approach-to-ai-adoption-as-business-benefits-outpace-hype.html" target="_blank" rel="noopener noreferrer">GTIA, 2026</a></li>
          </ul>
        </div>
      </section>

      <section id="about" className="ep-about">
        <div className="ep-wrap ep-split">
          <h2>Who you’ll work with</h2>
          <div>
            <p>
              I’m Brian Ballentine, founder of Epiphany Unlimited and a children’s book author with a passion for
              bringing stories to life. I spent more than 30 years in corporate IT and I’m a Lean Six Sigma Green
              Belt. I started this company to help people get what they know out of their heads and into something useful.
            </p>
            <p>Everything we do is for ease and flow (“4 E’s and FLOW”).</p>
            <button type="button" className="ep-link" onClick={onAboutClick}>What the 4 E’s and FLOW mean</button>
          </div>
        </div>
      </section>

      <section className="ep-sample">
        <div className="ep-wrap ep-split">
          <h2>See your story before you spend anything.</h2>
          <div>
            <p>
              After a short call, we’ll make one small sample from your own story. It’s watermarked and yours to view
              for 14 days. Like it? The finished version starts at <strong>$750</strong>, and what you pay counts toward
              any larger package.
            </p>
            <p>We make a limited number of samples each month.</p>
            <SampleButton />
          </div>
        </div>
      </section>

      <section className="ep-lit ep-rights">
        <div className="ep-wrap">
          <h2>Use it, or own it</h2>
          <p className="ep-rights__intro">
            Your story, photos and recordings are always yours. For the finished pieces we make, you choose.
          </p>
          <table>
            <thead>
              <tr><td /><th scope="col">Use it</th><th scope="col">Own it</th></tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">What you get</th>
                <td>Use the finished pieces in your own marketing for as long as you like. We keep the rights and the editable files.</td>
                <td>We transfer our rights and the editable files to you. Change them, resell them, or take them to another team.</td>
              </tr>
              {rights.map(([n, a, b]) => <tr key={n}><th scope="row">{n}</th><td className="price">{a}</td><td className="price">{b}</td></tr>)}
            </tbody>
          </table>
          <p className="ep-rights__note">
            Start with “Use it” and upgrade within 12 months by paying the difference. Websites and voice agents
            stay live while your monthly plan is active.
          </p>
          <p className="ep-rights__note">
            A Company Brain runs on our own software. With “Own it,” the setup we make for you is yours. The software
            stays ours, and you get a license to use it in your company. If you end the monthly plan, you keep your
            copy and can go on using it. Updates, support and anything we host for you stop.
          </p>
        </div>
      </section>

      <section className="ep-faq">
        <div className="ep-wrap ep-split">
          <h2>Questions people ask</h2>
          <div>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <section id="contact" className="ep-contact">
        <div className="ep-wrap ep-split">
          <div>
            <h2>Tell us your story</h2>
            <p className="ep-lede">A few lines is plenty. We usually reply within 4 to 5 hours.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
};

export default Home;
