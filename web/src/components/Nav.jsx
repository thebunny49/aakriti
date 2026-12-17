import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js';
import { scrollToTarget } from '../lib/scroll.js';
import { navLinks } from '../data/content.js';

export default function Nav({ ready }) {
  const root = useRef(null);

  useGSAP(
    () => {
      if (!ready) return;
      const nav = root.current;

      gsap.from(nav.querySelectorAll('.nav-item'), { yPercent: -120, opacity: 0, stagger: 0.06, duration: 1, delay: 0.6, ease: 'expo.out' });

      const hide = gsap.to(nav, { yPercent: -110, duration: 0.45, ease: 'power2.inOut', paused: true });
      ScrollTrigger.create({
        start: 240,
        end: 'max',
        onUpdate: (self) => (self.direction === 1 ? hide.play() : hide.reverse()),
        onLeaveBack: () => hide.reverse(),
      });

      document.querySelectorAll('[data-nav="light"]').forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 40px',
          end: 'bottom 40px',
          toggleClass: { targets: nav, className: 'is-light' },
        });
      });
    },
    { dependencies: [ready], scope: root },
  );

  const go = (event, href) => {
    event.preventDefault();
    scrollToTarget(href);
  };

  return (
    <header className="nav" ref={root}>
      <a className="nav-brand nav-item" href="#top" onClick={(e) => go(e, 0)} aria-label="Aakriti Engineering, back to top">
        <img src="/mark.png" alt="" />
        <span className="nav-name">
          <strong>Aakriti</strong>
          <small>Engineering &amp; Consultancy</small>
        </span>
      </a>
      <nav aria-label="Main">
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href} className="nav-item">
              <a href={link.href} onClick={(e) => go(e, link.href)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
