import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { marquee, brandTones } from '../data/content.js';
import BrandMark from './BrandMark.jsx';

function Row({ reverse = false }) {
  const items = [...marquee, ...marquee];
  return (
    <div className={`band-row${reverse ? ' band-row--alt' : ''}`}>
      {items.map((text, i) => (
        <span className="band-item" key={i}>
          {reverse ? <span className={`band-chip band-${brandTones[i % brandTones.length]}`}>{text}</span> : <span className="band-word">Aakriti</span>}
          {!reverse && <BrandMark className="band-mark" />}
          {!reverse && <span className="band-text">{text}</span>}
        </span>
      ))}
    </div>
  );
}

export default function BrandBand() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const scroll = { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 };
      gsap.fromTo(q('.band-row')[0], { xPercent: 0 }, { xPercent: -35, ease: 'none', scrollTrigger: scroll });
      gsap.fromTo(q('.band-row')[1], { xPercent: -35 }, { xPercent: 0, ease: 'none', scrollTrigger: { ...scroll } });
    },
    { scope: root },
  );

  return (
    <section className="band" ref={root} aria-label="Aakriti: homes, designed and built">
      <Row />
      <Row reverse />
    </section>
  );
}
