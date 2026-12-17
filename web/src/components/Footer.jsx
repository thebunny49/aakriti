import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { scrollToTarget } from '../lib/scroll.js';
import { navLinks } from '../data/content.js';
import BrandMark from './BrandMark.jsx';
import BrandStrip from './BrandStrip.jsx';

const word = 'AAKRITI'.split('');

export default function Footer() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.from(q('.foot-letter'), {
        yPercent: 110,
        stagger: 0.06,
        duration: 1.6,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.foot-word')[0], start: 'top 95%' },
      });
      const intro = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 80%' } });
      intro
        .from(q('.foot-strip span'), { scaleX: 0, transformOrigin: '0% 50%', stagger: 0.1, duration: 1, ease: 'expo.inOut' })
        .from(
          q('.foot-mark .bm-piece'),
          {
            x: () => gsap.utils.random(-90, 90),
            y: () => gsap.utils.random(-90, 90),
            rotate: () => gsap.utils.random(-45, 45),
            opacity: 0,
            transformOrigin: '50% 50%',
            stagger: 0.06,
            duration: 1.4,
            ease: 'expo.out',
          },
          0.2,
        )
        .from(q('.foot-tagline'), { y: 30, opacity: 0, duration: 1.2, ease: 'expo.out' }, 0.5);
    },
    { scope: root },
  );

  const go = (event, href) => {
    event.preventDefault();
    scrollToTarget(href);
  };

  return (
    <footer className="footer" ref={root} data-nav="light">
      <BrandStrip className="foot-strip" />
      <div className="foot-top wrap">
        <div className="foot-brand">
          <BrandMark className="foot-mark" title="Aakriti Engineering & Consultancy" />
          <p className="foot-tagline">
            Homes, designed
            <br />
            and built.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="foot-links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={(e) => go(e, link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#top" onClick={(e) => go(e, 0)}>
                Back to the top ↑
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="foot-word wrap" aria-hidden="true">
        {word.map((letter, i) => (
          <span className="mask" key={i}>
            <span className="foot-letter">{letter}</span>
          </span>
        ))}
      </div>

      <div className="foot-base wrap meta">
        <span>© {new Date().getFullYear()} Aakriti Engineering &amp; Consultancy</span>
        <span>Photographs: Unsplash contributors</span>
      </div>
    </footer>
  );
}
