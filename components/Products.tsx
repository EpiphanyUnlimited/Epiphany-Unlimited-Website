import React from 'react';
import ShopScene from './ShopScene';
import FormDemo from './FormDemo';

const raven = [
  ['Answers from your own notes', 'Raven shows which note an answer came from, so your team can check it.'],
  ['Built with your people', 'We sit down with your staff and write down how the work really gets done.'],
  ['Kept up to date', 'Each process has an owner and a review date. Outdated notes are kept, but left out of the answers.'],
  ['Yours to keep', 'Your information is stored as plain files you can open without Raven.'],
];

interface ProductsProps {
  onNavigate: (id: string) => void;
}

const Products: React.FC<ProductsProps> = ({ onNavigate }) => {
  const go = (id: string) => (e: React.MouseEvent) => { e.preventDefault(); onNavigate(id); };
  return (
    <main className="ep">
      <section className="ep-page-top">
        <div className="ep-wrap">
          <h1>Products that turn what’s in your head into something useful.</h1>
          <p className="ep-lede">One for your company, two for your phone, and one on the way.</p>
        </div>
      </section>

      <section className="ep-raven">
        <div className="ep-wrap">
          <div className="ep-raven__top">
            <div>
              <h2>Raven, your Company Brain</h2>
              <p className="ep-lede">
                Every business has someone who knows how everything works. Raven gives the whole team a place to ask,
                even when that person is out.
              </p>
              <div className="ep-actions">
                <a href="#contact" onClick={go('contact')} className="ep-btn">Ask us about Raven</a>
              </div>
            </div>
            <figure>
              <div className="ep-ask">
                <p className="ask">A customer wants to cancel a cake order. What do we do?</p>
                <div className="reply">
                  <p>Offer a full refund if they call at least five days ahead. After that, offer store credit and tell the shift lead.</p>
                  <p className="from">From your note “Cake orders and refunds”</p>
                </div>
              </div>
              <figcaption className="ep-caption">Our example, using a made-up bakery.</figcaption>
            </figure>
          </div>
          <dl className="ep-raven__facts">
            {raven.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
          <p className="ep-raven__note">
            We set Raven up for one department at a time, then keep it current with a monthly plan. Raven is our own
            software, licensed to your company.
          </p>
        </div>
      </section>

      <section className="ep-lit ep-work">
        <div className="ep-wrap">
          <h2>Apps you can get today</h2>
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
              <p className="ep-caption">Our illustration of the idea.</p>
              <h3>FormWiz</h3>
              <p>Fills in PDF forms by asking you questions out loud.</p>
              <a className="ep-link" href="https://play.google.com/store/apps/details?id=com.epiphanyunlimited.formwiz" target="_blank" rel="noopener noreferrer">Get FormWiz on Google Play</a>
            </article>
          </div>
        </div>
      </section>

      <section className="ep-better">
        <div className="ep-wrap ep-split">
          <div>
            <h2>Flow Better</h2>
            <p className="ep-soon">Coming soon</p>
          </div>
          <div>
            <p className="ep-lede">You aren’t broken, just cluttered.</p>
            <p>
              Flow Better is a journal that helps you see your own patterns. Write down whatever is on your mind. Over
              time, it shows you what gives you energy, what drains it, and what keeps coming up.
            </p>
            <p>When you know better, you Flow Better.</p>
            <a href="#contact" onClick={go('contact')} className="ep-link">Ask us to tell you when it’s ready</a>
            <p className="ep-better__care">Flow Better is for self-reflection. It isn’t medical or mental health care.</p>
          </div>
        </div>
        <svg className="ep-untangle" viewBox="0 0 1200 160" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 95C-32 96 -12 92 10 100C32 108 67 138 90 145C113 152 131 144 148 140C166 137 183 130 194 122C206 115 215 105 220 96C224 87 224 76 221 68C218 59 209 50 200 44C191 38 177 33 165 31C152 29 137 29 124 31C112 33 99 38 89 44C80 49 73 57 69 65C66 73 66 83 69 91C73 99 80 107 89 114C98 120 111 125 125 128C138 131 153 132 167 131C181 130 196 126 208 121C220 116 230 109 237 101C244 93 248 84 249 75C249 66 246 57 241 49C235 42 226 35 216 30C205 25 192 22 179 21C167 20 153 22 141 25C129 28 117 34 109 41C101 47 95 56 92 65C89 74 89 84 93 92C96 101 103 110 111 117C120 123 132 129 144 133C156 136 171 138 184 138C197 137 211 135 222 130C234 126 244 120 252 113C260 106 265 97 268 89C271 81 271 72 269 65C267 58 261 51 256 46C250 41 242 37 235 35C227 33 219 33 212 35C206 37 199 40 196 45C192 50 190 56 191 62C191 69 194 76 199 83C205 89 213 96 222 101C231 106 243 111 255 113C266 116 279 117 291 116C303 116 315 114 325 110C335 107 344 102 351 97C357 92 362 85 364 79C366 73 365 67 364 62C362 57 357 52 352 49C347 46 340 44 333 44C327 43 320 45 314 47C308 50 302 54 299 59C295 64 292 70 292 76C292 82 294 88 297 94C300 100 306 105 312 109C319 114 327 117 335 118C343 120 353 120 361 119C369 118 378 115 385 111C392 107 398 102 403 96C407 91 410 84 412 79C413 73 412 66 411 61C410 56 406 51 403 48C400 45 395 43 391 42C387 42 382 43 379 45C376 47 373 50 372 54C371 58 371 64 372 69C374 74 377 80 382 85C386 90 393 96 400 99C407 103 415 107 423 109C431 110 441 111 449 111C457 110 466 108 473 106C481 103 487 99 493 95C498 91 503 86 506 82C509 78 511 73 512 69C513 65 513 61 513 59C512 57 511 55 510 55C510 55 509 55 508 57C508 59 508 61 510 65C511 68 513 72 516 76C519 80 523 84 528 88C533 92 539 95 546 98C552 101 560 103 567 104C574 104 581 104 588 104C595 103 602 100 609 98C615 95 620 92 625 88C630 84 634 80 637 76C641 73 643 69 645 65C647 62 648 60 649 58C651 56 651 55 653 55C654 55 655 57 656 58C658 60 660 63 663 66C666 69 669 73 673 77C677 80 682 84 687 88C693 91 699 94 705 97C712 99 719 101 726 102C733 103 740 103 747 102C754 101 761 100 768 98C774 95 781 92 787 89C793 86 799 82 804 79C810 76 815 73 820 70C825 67 829 65 834 63C839 62 844 61 849 61C854 61 860 61 866 63C871 64 877 66 884 68C891 71 898 74 906 77C913 80 921 83 930 85C938 88 947 91 957 93C966 94 976 96 985 97C995 97 1005 97 1016 97C1026 96 1036 94 1047 93C1057 91 1068 88 1078 86C1089 84 1100 81 1111 78C1122 75 1133 73 1145 71C1157 68 1169 67 1181 65C1194 64 1214 64 1221 64" vectorEffect="non-scaling-stroke" />
        </svg>
      </section>
    </main>
  );
};

export default Products;
