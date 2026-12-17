import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP, EASE_DRAW } from '../lib/gsap.js';
import { stages, img } from '../data/content.js';
import IsoBuilding from './IsoBuilding.jsx';

function prepareDraw(elements) {
  elements.forEach((el) => {
    const length = el.getTotalLength();
    gsap.set(el, { strokeDasharray: length, strokeDashoffset: length, opacity: 0 });
  });
  return elements;
}

export default function BuildStory() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const texts = q('.story-text');
      const thumbs = q('.story-thumb');
      const bars = q('.story-bar i');
      const floors = q('.iso-floor');

      gsap.set(texts.slice(1), { autoAlpha: 0, y: 24 });
      gsap.set(thumbs.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' });

      gsap.set(q('.grid-line'), { opacity: 0 });
      gsap.set(q('.iso-peg, .iso-bore'), { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(q('.iso-label'), { opacity: 0 });
      prepareDraw(q('.dim-line, .ghost-line, .mep'));
      gsap.set(q('.iso-footing, .iso-plinth'), { opacity: 0, y: 26 });
      gsap.set(q('.iso-col'), { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set(q('.iso-slab'), { opacity: 0, y: -40 });
      gsap.set(q('.iso-facade'), { opacity: 0, y: 14 });
      gsap.set(q('.iso-roof > g'), { opacity: 0, y: -18 });
      gsap.set(q('.crane-mast'), { scaleY: 0, transformOrigin: '50% 100%' });
      gsap.set(q('.crane-jib'), { opacity: 0, y: -24 });
      gsap.set(q('.iso-tree'), { scale: 0, transformOrigin: '50% 100%' });
      gsap.set(q('.iso-path, .iso-pool, .iso-pool-edge'), { opacity: 0 });

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      tl.fromTo(q('.story-patch-a'), { rotate: -6, xPercent: -6 }, { rotate: 6, xPercent: 6, duration: stages.length }, 0).fromTo(
        q('.story-patch-b'),
        { yPercent: 10 },
        { yPercent: -10, duration: stages.length },
        0,
      );

      stages.forEach((_, i) => {
        tl.to(bars[i], { scaleX: 1, duration: 1 }, i);
        if (i === 0) return;
        tl.to(texts[i - 1], { autoAlpha: 0, y: -24, duration: 0.18, ease: 'power2.in' }, i)
          .to(texts[i], { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' }, i + 0.14)
          .to(thumbs[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.4, ease: 'power2.inOut' }, i);
      });

      tl.to(q('.grid-line'), { opacity: 1, duration: 0.3, stagger: 0.012 }, 1)
        .to(q('.iso-peg, .iso-bore'), { scale: 1, duration: 0.2, stagger: 0.05, ease: 'back.out(2)' }, 1 + 0.3)
        .set(q('.dim-line'), { opacity: 1 }, 1 + 0.45)
        .to(q('.dim-line'), { strokeDashoffset: 0, duration: 0.3, ease: EASE_DRAW }, 1 + 0.45)
        .to(q('.iso-label'), { opacity: 1, duration: 0.15 }, 1 + 0.65);

      tl.set(q('.ghost-line'), { opacity: 1 }, 2 + 0.05).to(
        q('.ghost-line'),
        { strokeDashoffset: 0, duration: 0.6, stagger: 0.04, ease: EASE_DRAW },
        2 + 0.05,
      );

      tl.to(q('.grid-line'), { opacity: 0.35, duration: 0.3 }, 3)
        .to(q('.iso-bore'), { scale: 0, duration: 0.15 }, 3)
        .to(q('.iso-footing'), { opacity: 1, y: 0, duration: 0.3, stagger: 0.025, ease: 'power2.out' }, 3 + 0.1)
        .to(q('.iso-plinth'), { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, 3 + 0.55);

      tl.to(q('.crane-mast'), { scaleY: 1, duration: 0.3, ease: 'power2.out' }, 4)
        .to(q('.crane-jib'), { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 4 + 0.22);
      floors.forEach((floor, k) => {
        const at = 4 + 0.25 + k * 0.17;
        const cols = floor.querySelectorAll('.iso-col');
        tl.to(cols, { scaleY: 1, duration: 0.12, stagger: 0.004, ease: 'power2.out' }, at)
          .to(floor.querySelector('.iso-slab'), { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' }, at + 0.07);
      });

      tl.set(q('.mep'), { opacity: 1 }, 5)
        .to(q('.mep-riser'), { strokeDashoffset: 0, duration: 0.4, ease: EASE_DRAW }, 5 + 0.05)
        .to(q('.mep-duct, .mep-power'), { strokeDashoffset: 0, duration: 0.3, stagger: 0.06, ease: EASE_DRAW }, 5 + 0.2);

      tl.to(q('.iso-mep'), { opacity: 0, duration: 0.25 }, 6 + 0.05)
        .to(q('.iso-facade'), { opacity: 1, y: 0, duration: 0.2, stagger: 0.12, ease: 'power2.out' }, 6 + 0.05)
        .to(q('.iso-roof > g'), { opacity: 1, y: 0, duration: 0.15, stagger: 0.04, ease: 'power2.out' }, 6 + 0.55)
        .to(q('.ghost-line'), { opacity: 0, duration: 0.25 }, 6 + 0.6);

      tl.to(q('.iso-crane'), { opacity: 0, y: -60, duration: 0.3, ease: 'power2.in' }, 7)
        .to(q('.iso-dims, .iso-pegs, .iso-footing'), { opacity: 0, duration: 0.2 }, 7)
        .to(q('.grid-line'), { opacity: 0, duration: 0.25 }, 7 + 0.1)
        .to(q('.iso-path, .iso-pool, .iso-pool-edge'), { opacity: 1, duration: 0.2 }, 7 + 0.2)
        .to(q('.iso-tree'), { scale: 1, duration: 0.25, stagger: 0.05, ease: 'back.out(1.6)' }, 7 + 0.25)
        .to({}, { duration: 0.3 });

      ScrollTrigger.create({
        trigger: q('.story-pin')[0],
        start: 'top top',
        end: () => `+=${window.innerHeight * stages.length * 0.85}`,
        pin: true,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
      });

      gsap.from(q('.story-head > *'), {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: 'top 75%' },
      });
    },
    { scope: root },
  );

  return (
    <section id="process" className="story" ref={root}>
      <div className="story-pin">
        <header className="story-head wrap">
          <span className="label label-orange">Fig. 02 · Process</span>
          <h2 className="story-title">How an Aakriti home gets made</h2>
          <span className="label label-muted">Scroll to build the house ↓</span>
        </header>

        <div className="story-stage wrap">
          <div className="story-copy">
            {stages.map((s) => (
              <article className="story-text" key={s.title}>
                <span className="story-index">{s.index}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <span className="meta">{s.meta}</span>
              </article>
            ))}
          </div>

          <div className="story-visual">
            <span className="story-patch story-patch-a" aria-hidden="true" />
            <span className="story-patch story-patch-b" aria-hidden="true" />
            <IsoBuilding />
          </div>

          <div className="story-thumbs" aria-hidden="true">
            {stages.map((s, i) => (
              <figure className="story-thumb" key={s.title} style={{ zIndex: i }}>
                <img src={img(s.image)} alt="" loading="lazy" />
              </figure>
            ))}
          </div>
        </div>

        <div className="story-bars wrap" aria-hidden="true">
          {stages.map((s) => (
            <span className="story-bar" key={s.title}>
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
