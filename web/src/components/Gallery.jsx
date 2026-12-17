import { useRef, useState } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { img, recentWork, brandTones } from '../data/content.js';

const pad = (n) => String(n).padStart(2, '0');

export default function Gallery() {
  const root = useRef(null);
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      gsap.fromTo(
        q('.gal-item'),
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          stagger: 0.08,
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: track.current, start: 'top 85%' },
        },
      );
      gsap.from(q('.gal-head > *'), { y: 30, opacity: 0, stagger: 0.08, scrollTrigger: { trigger: root.current, start: 'top 80%' } });
    },
    { scope: root },
  );

  const itemWidth = () => track.current.querySelector('.gal-item').getBoundingClientRect().width + 16;

  const onScroll = () => {
    const next = Math.round(track.current.scrollLeft / itemWidth());
    setIndex(Math.min(recentWork.length - 1, next));
  };

  const go = (dir) => {
    const target = gsap.utils.clamp(0, recentWork.length - 1, index + dir);
    gsap.to(track.current, { scrollLeft: target * itemWidth(), duration: 1, ease: 'power3.inOut' });
  };

  return (
    <section className="gallery" ref={root}>
      <header className="gal-head wrap">
        <h2>
          Inside Aakriti homes <sup className="mono">{recentWork.length}</sup>
        </h2>
        <div className="gal-controls">
          <span className="mono">
            {pad(index + 1)} / {pad(recentWork.length)}
          </span>
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous photograph">
            ←
          </button>
          <button type="button" onClick={() => go(1)} disabled={index === recentWork.length - 1} aria-label="Next photograph">
            →
          </button>
        </div>
      </header>

      <ul className="gal-track" ref={track} onScroll={onScroll}>
        {recentWork.map((w, i) => (
          <li className={`gal-item tone-${brandTones[i % brandTones.length]}`} key={w.image}>
            <img src={img(w.image)} alt={`${w.kind}, ${w.place}`} loading="lazy" draggable="false" />
            <span className="gal-cap">
              <span className="mono">{pad(i + 1)}</span> {w.place} · {w.kind}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
