import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, SplitText, useGSAP, EASE_DRAW } from '../lib/gsap.js';
import { scrollToTarget } from '../lib/scroll.js';
import { img, searchChips, categories, brandTones } from '../data/content.js';
import BrandMark from './BrandMark.jsx';
import BrandStrip from './BrandStrip.jsx';

const outlines = [
  'M180,240 L282,203 L282,362 L180,358 Z',
  'M305,165 L628,284 L628,326 L305,366 Z',
  'M28,352 L380,368 L380,508 L28,520 Z',
  'M233,413 L363,418 L363,451 L233,450 Z',
  'M475,357 L796,290 L910,350',
  'M475,384 L848,332',
  'M848,323 L910,352 L912,500 L848,556',
  'M475,490 L790,513 L790,577 L475,521',
  'M572,386 L572,496',
  'M700,376 L700,503',
  'M790,331 L790,513',
];

const levels = [
  { y: 165, label: '+6.60 Roof' },
  { y: 290, label: '+3.30 First floor' },
  { y: 512, label: '±0.00 Plinth' },
];

export default function Hero({ ready, onBrief }) {
  const root = useRef(null);
  const [query, setQuery] = useState('');

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const paths = q('.hero-lines path');
      paths.forEach((p) => {
        const length = p.getTotalLength();
        gsap.set(p, { strokeDasharray: length, strokeDashoffset: length });
      });

      if (!ready) {
        gsap.set(q('.hero-media'), { clipPath: 'inset(0% 0% 100% 0%)' });
        gsap.set(q('.hero-fade'), { opacity: 0, y: 24 });
        gsap.set(q('.hero-title'), { opacity: 0 });
        return;
      }

      const split = SplitText.create(q('.hero-title')[0], { type: 'lines', mask: 'lines', linesClass: 'line' });
      gsap.set(q('.hero-title'), { opacity: 1 });

      gsap
        .timeline({ defaults: { ease: 'expo.out' } })
        .to(q('.hero-media'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut' })
        .from(q('.hero-img'), { scale: 1.35, duration: 2.4 }, 0)
        .to(paths, { strokeDashoffset: 0, duration: 1.8, stagger: 0.07, ease: EASE_DRAW }, 0.9)
        .from(q('.hero-level'), { opacity: 0, stagger: 0.12, duration: 1 }, 1.4)
        .from(split.lines, { yPercent: 105, stagger: 0.1, duration: 1.4 }, 0.9)
        .to(q('.hl'), { '--hl': 1, duration: 1.1, ease: 'expo.inOut' }, 1.6)
        .to(q('.hero-fade'), { opacity: 1, y: 0, stagger: 0.08, duration: 1.2 }, 1.2)
        .from(
          q('.hero-brand .bm-piece'),
          {
            x: () => gsap.utils.random(-160, 160),
            y: () => gsap.utils.random(-140, 140),
            rotate: () => gsap.utils.random(-50, 50),
            opacity: 0,
            transformOrigin: '50% 50%',
            stagger: 0.08,
            duration: 1.8,
          },
          1,
        );

      q('.hero-brand .bm-piece').forEach((piece, i) => {
        gsap.to(piece, {
          y: (i % 3) * -30 - 20,
          x: (i % 2 ? 1 : -1) * (10 + i * 3),
          ease: 'none',
          scrollTrigger: { trigger: q('.hero-body')[0], start: 'top 60%', end: 'bottom top', scrub: true },
        });
      });

      gsap.to(q('.hero-img'), {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: q('.hero-media')[0], start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(q('.hero-lines'), {
        yPercent: 22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: q('.hero-media')[0], start: 'top top', end: 'bottom top', scrub: true },
      });

      ScrollTrigger.refresh();
      return () => split.revert();
    },
    { dependencies: [ready], scope: root },
  );

  const submit = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    onBrief(query.trim());
    scrollToTarget('#contact');
  };

  const pick = (chip) => {
    setQuery(chip);
    onBrief(chip);
    scrollToTarget('#contact');
  };

  return (
    <section id="top" className="hero" ref={root}>
      <div className="hero-media" data-nav="light">
        <img className="hero-img" src={img('hero')} alt="Two-storey Aakriti home at dusk with an open ground floor deck" />
        <svg className="hero-lines" viewBox="0 0 1024 682" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {outlines.map((d) => (
            <path key={d} d={d} />
          ))}
          {levels.map((l) => (
            <g key={l.y} className="hero-level">
              <line x1="924" x2="1012" y1={l.y} y2={l.y} />
              <text x="1012" y={l.y - 4} textAnchor="end">
                {l.label}
              </text>
            </g>
          ))}
        </svg>
        <span className="hero-caption mono hero-fade">Fig. 01 · An Aakriti home, Jaipur · G+1 · 4 bedrooms · 14 months</span>
      </div>

      <div className="hero-body wrap">
        <div className="hero-copy">
          <div className="hero-brandline hero-fade">
            <BrandStrip />
            <span>Aakriti Engineering &amp; Consultancy</span>
          </div>
          <h1 className="hero-title">
            <span className="hl hl-orange">Homes</span> drawn, engineered and built for the families who live in them.
          </h1>

          <div className="hero-tools">
            <form className="brief hero-fade" onSubmit={submit} role="search">
              <label htmlFor="brief" className="sr-only">
                Describe the home you want to build
              </label>
              <input id="brief" type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Describe the home you want to build" autoComplete="off" />
              <button type="submit" aria-label="Send brief">
                →
              </button>
            </form>
            <ul className="chips hero-fade">
              {searchChips.map((chip, i) => (
                <li key={chip}>
                  <button type="button" className={`chip-${brandTones[i % brandTones.length]}`} onClick={() => pick(chip)}>
                    {chip}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-brand" aria-hidden="true">
          <BrandMark variant="soft" />
          <span className="hero-brand-cap mono hero-fade">Aakriti · आकृति · form, shape, structure</span>
        </div>

        <ul className="cats hero-fade">
          {categories.map((c) => (
            <li key={c.label}>
              <a href="#work" onClick={(e) => (e.preventDefault(), scrollToTarget('#work'))}>
                See {c.label}
                <sup>{c.count}</sup>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
