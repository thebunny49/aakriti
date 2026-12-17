import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { img, services, brandTones } from '../data/content.js';

export default function Services() {
  const root = useRef(null);
  const moveRef = useRef(null);
  const [active, setActive] = useState(-1);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const preview = q('.svc-preview')[0];
      gsap.set(preview, { xPercent: -50, yPercent: -50, autoAlpha: 0 });

      const xTo = gsap.quickTo(preview, 'x', { duration: 0.6, ease: 'power3' });
      const yTo = gsap.quickTo(preview, 'y', { duration: 0.6, ease: 'power3' });
      moveRef.current = (event) => {
        const bounds = root.current.getBoundingClientRect();
        xTo(event.clientX - bounds.left);
        yTo(event.clientY - bounds.top);
      };

      q('.svc-row').forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: 'top 88%' } });
        tl.from(row.querySelector('.svc-rule'), { scaleX: 0, transformOrigin: '0% 50%', duration: 1.2, ease: 'expo.inOut' }).from(
          row.querySelectorAll('.svc-num, .svc-title, .svc-body, .svc-meta'),
          { y: 28, opacity: 0, stagger: 0.06, duration: 1, ease: 'expo.out' },
          0.25,
        );
      });

      gsap.from(q('.svc-head > *'), { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: q('.svc-head')[0], start: 'top 80%' } });
      gsap.to(q('.svc-head .hl'), { '--hl': 1, duration: 1.2, ease: 'expo.inOut', delay: 0.4, scrollTrigger: { trigger: q('.svc-head')[0], start: 'top 80%' } });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.to(q('.svc-preview'), {
        autoAlpha: active === -1 ? 0 : 1,
        scale: active === -1 ? 0.85 : 1,
        duration: 0.5,
        ease: 'power3.out',
      });
      q('.svc-preview img').forEach((image, i) => {
        gsap.to(image, {
          clipPath: i === active ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          scale: i === active ? 1 : 1.2,
          duration: 0.7,
          ease: 'expo.out',
        });
      });
    },
    { dependencies: [active], scope: root },
  );

  return (
    <section id="services" className="services wrap" ref={root} onMouseMove={(e) => moveRef.current?.(e)} onMouseLeave={() => setActive(-1)}>
      <header className="svc-head">
        <span className="label label-sky">Fig. 03 · Services</span>
        <h2>
          Everything your <span className="hl hl-sky">home</span> needs
        </h2>
        <p className="lede">From the first floor plan to the last light switch. Hire Aakriti for the whole house, or for any one line below.</p>
      </header>

      <ol className="svc-list">
        {services.map((s, i) => (
          <li className={`svc-row tone-${brandTones[i % brandTones.length]}`} key={s.title} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <span className="svc-rule" />
            <span className="svc-num mono">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="svc-title">
              <span>{s.title}</span>
            </h3>
            <p className="svc-body">{s.body}</p>
            <span className="svc-meta meta">{s.meta}</span>
          </li>
        ))}
      </ol>

      <div className="svc-preview" aria-hidden="true">
        {services.map((s) => (
          <img key={s.title} src={img(s.image)} alt="" loading="lazy" />
        ))}
      </div>
    </section>
  );
}
