import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap.js';
import { img } from '../data/content.js';
import BrandMark from './BrandMark.jsx';
import BrandStrip from './BrandStrip.jsx';

const word = 'AAKRITI'.split('');

function loadImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = src;
  });
}

export default function Loader({ onDone }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const counter = { value: 0 };
      const render = () => {
        q('.loader-count')[0].textContent = String(Math.round(counter.value)).padStart(3, '0');
      };

      const assets = Promise.all([document.fonts.ready, loadImage(img('hero'))]);

      const intro = gsap.timeline();
      intro
        .from(q('.bm-piece'), {
          y: () => gsap.utils.random(-120, 120),
          x: () => gsap.utils.random(-80, 80),
          rotate: () => gsap.utils.random(-40, 40),
          opacity: 0,
          transformOrigin: '50% 50%',
          stagger: 0.07,
          duration: 1.3,
          ease: 'expo.out',
        })
        .from(q('.loader-letter'), { yPercent: 110, stagger: 0.05, duration: 1, ease: 'expo.out' }, 0.6)
        .from(q('.loader-tag'), { yPercent: 110, duration: 0.9, ease: 'expo.out' }, 0.9)
        .from(q('.brand-strip span'), { scaleX: 0, transformOrigin: '0% 50%', stagger: 0.12, duration: 0.9, ease: 'expo.inOut' }, 0.2)
        .to(counter, { value: 84, duration: 1.8, ease: 'power2.inOut', onUpdate: render }, 0);

      Promise.all([assets, intro.then()]).then(() => {
        gsap
          .timeline()
          .to(counter, { value: 100, duration: 0.5, ease: 'power1.out', onUpdate: render })
          .to(q('.loader-letter, .loader-tag, .loader-count'), { yPercent: -110, stagger: 0.03, duration: 0.6, ease: 'expo.in' }, '+=0.15')
          .to(q('.bm-piece'), { y: -40, opacity: 0, stagger: 0.03, duration: 0.5, ease: 'power3.in' }, '<')
          .add(() => onDone(), '-=0.15')
          .to(root.current, { yPercent: -100, duration: 1.2, ease: 'expo.inOut' }, '-=0.15')
          .set(root.current, { display: 'none' });
      });
    },
    { scope: root },
  );

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="loader-center">
        <BrandMark className="loader-mark" />
        <div className="loader-word">
          {word.map((letter, i) => (
            <span className="mask" key={i}>
              <span className="loader-letter">{letter}</span>
            </span>
          ))}
        </div>
        <span className="mask">
          <span className="loader-tag">— Engineering &amp; Consultancy —</span>
        </span>
      </div>
      <div className="loader-foot wrap">
        <BrandStrip />
        <div className="loader-row">
          <span>Homes, designed and built</span>
          <span className="mask">
            <span className="loader-count mono">000</span>
          </span>
        </div>
      </div>
    </div>
  );
}
