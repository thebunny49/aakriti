import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { img, places } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Places() {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.from(q('.place-row'), {
        y: 40,
        opacity: 0,
        stagger: 0.07,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.place-list')[0], start: 'top 80%' },
      });
      gsap.fromTo(
        q('.place-media')[0],
        { clipPath: 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: q('.place-media')[0], start: 'top 80%' } },
      );
      gsap.from(q('.places-head > *'), { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 75%' } });
    },
    { scope: root },
  );

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      q('.place-media img').forEach((image, i) => {
        if (i === active) {
          gsap.set(image, { zIndex: 2 });
          gsap.fromTo(image, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.18 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.1, ease: 'expo.out' });
          return;
        }
        gsap.set(image, { zIndex: 1, delay: 0.6 });
      });
    },
    { dependencies: [active], scope: root },
  );

  const current = places[active];

  return (
    <section className="places wrap" ref={root}>
      <header className="places-head">
        <span className="label label-blue">Fig. 05 · Where we build</span>
        <h2>Aakriti homes in seven cities.</h2>
      </header>

      <div className="places-grid">
        <ul className="place-list">
          {places.map((p, i) => (
            <li key={p.city} className={`place-row tone-${p.tone}${i === active ? ' is-active' : ''}`}>
              <button type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}>
                <span className="place-city">{p.city}</span>
                <span className="place-kind meta">{p.kind}</span>
                <sup className="mono">{p.count}</sup>
              </button>
            </li>
          ))}
        </ul>

        <div className={`place-media-wrap tone-${current.tone}`}>
          <span className="place-patch" aria-hidden="true" />
          <figure className="place-media">
          {places.map((p) => (
            <img key={p.city} src={img(p.image)} alt={`${p.kind} in ${p.city}`} loading="lazy" />
          ))}
          <figcaption className="place-cap">
            <span className="mono">
              {pad(active + 1)} / {pad(places.length)}
            </span>
            <span>
              {current.city} · {current.kind} · {current.count} homes
            </span>
          </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
