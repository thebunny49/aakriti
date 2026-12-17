import { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsap.js';
import { scrollToTarget } from '../lib/scroll.js';
import { img, projects, brandTones } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Projects() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const slides = q('.pj-slide');
      const callouts = q('.pj-callout');
      const bars = q('.pj-bar i');
      const counter = q('.pj-count-current')[0];
      const total = slides.length;

      gsap.set(slides.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(bars, { scaleX: 0, transformOrigin: '0% 50%' });
      callouts.forEach((c) => {
        const line = c.querySelector('.pj-line');
        gsap.set(line, { attr: { x2: line.getAttribute('x1'), y2: line.getAttribute('y1') } });
        gsap.set(c.querySelector('.pj-dot'), { scale: 0, transformOrigin: '50% 50%' });
        gsap.set(c.querySelector('.pj-card'), { autoAlpha: 0, y: 16 });
      });

      const showCallout = (tl, c, at) => {
        const line = c.querySelector('.pj-line');
        return tl
          .to(c.querySelector('.pj-dot'), { scale: 1, duration: 0.12, ease: 'back.out(3)' }, at)
          .to(line, { attr: { x2: line.dataset.x2, y2: line.dataset.y2 }, duration: 0.18, ease: 'power2.inOut' }, at + 0.06)
          .to(c.querySelector('.pj-card'), { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, at + 0.16);
      };

      const hideCallout = (tl, c, at) =>
        tl.to(c.querySelectorAll('.pj-dot, .pj-card, .pj-line'), { autoAlpha: 0, duration: 0.12, ease: 'power1.in' }, at);

      const tl = gsap.timeline({ paused: true, defaults: { ease: 'none' } });

      const startClip = () => (window.innerWidth < 800 ? 'inset(48% 6% 8% 6%)' : 'inset(16% 6% 16% 40%)');

      tl.fromTo(q('.pj-frame'), { clipPath: startClip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1, ease: 'power2.inOut' }, 0)
        .fromTo(q('.pj-slide img')[0], { scale: 1.45 }, { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
        .to(q('.pj-intro'), { opacity: 0, y: -40, duration: 0.5, ease: 'power1.in' }, 0)
        .from(q('.pj-hud'), { opacity: 0, duration: 0.3 }, 0.8);

      showCallout(tl, callouts[0], 1);
      tl.to(bars[0], { scaleX: 1, duration: 1 }, 1);

      for (let i = 1; i < total; i += 1) {
        const at = 1 + i;
        hideCallout(tl, callouts[i - 1], at - 0.05);
        tl.to(slides[i], { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'power2.inOut' }, at)
          .fromTo(slides[i].querySelector('img'), { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 0.6, ease: 'power2.out' }, at)
          .to(slides[i - 1].querySelector('img'), { yPercent: -10, scale: 1.05, duration: 0.5, ease: 'power2.inOut' }, at)
          .to(bars[i], { scaleX: 1, duration: 1 }, at);
        showCallout(tl, callouts[i], at + 0.4);
      }
      tl.to({}, { duration: 0.4 });

      ScrollTrigger.create({
        trigger: q('.pj-pin')[0],
        start: 'top top',
        end: () => `+=${window.innerHeight * (total + 1.5)}`,
        pin: true,
        scrub: 0.8,
        animation: tl,
        invalidateOnRefresh: true,
        onUpdate: () => {
          const index = gsap.utils.clamp(1, total, Math.floor(tl.time() - 0.25));
          counter.textContent = pad(index);
        },
      });
    },
    { scope: root },
  );

  return (
    <section id="work" className="projects" ref={root}>
      <div className="pj-pin" data-nav="light">
        <div className="pj-intro wrap">
          <span className="label label-orange">Fig. 04 · Aakriti homes</span>
          <h2>Six homes, six families.</h2>
          <p className="lede">Villas, family houses and one living room we are proud of. Each one designed, engineered and supervised by Aakriti.</p>
        </div>

        <div className="pj-frame">
          {projects.map((p, i) => (
            <figure className="pj-slide" key={p.title} style={{ zIndex: i + 1 }}>
              <img src={img(p.image)} alt={p.title} loading={i === 0 ? 'eager' : 'lazy'} />
              <div className="pj-callout">
                <svg className="pj-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <line
                    className="pj-line"
                    x1={p.dot[0]}
                    y1={p.dot[1]}
                    x2={p.card[0]}
                    y2={p.card[1] + 3}
                    data-x2={p.card[0]}
                    data-y2={p.card[1] + 3}
                  />
                </svg>
                <span className="pj-dot" style={{ left: `${p.dot[0]}%`, top: `${p.dot[1]}%` }} />
                <div className={`pj-card tone-${brandTones[i % brandTones.length]}`} style={{ left: `${p.card[0]}%`, top: `${p.card[1]}%` }}>
                  <span className="label">
                    Fig. {pad(i + 1)} · {p.place}
                  </span>
                  <h3>{p.title}</h3>
                  <span className="pj-meta">{p.meta}</span>
                  <a href="#contact" className="link" onClick={(e) => (e.preventDefault(), scrollToTarget('#contact'))}>
                    Discuss a similar project →
                  </a>
                </div>
              </div>
            </figure>
          ))}

          <div className="pj-hud wrap">
            <span className="mono">
              <span className="pj-count-current">01</span> / {pad(projects.length)}
            </span>
            <div className="pj-bars">
              {projects.map((p) => (
                <span className="pj-bar" key={p.title}>
                  <i />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
