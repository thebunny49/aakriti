import { useRef } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap.js';
import { img, stats } from '../data/content.js';

export default function Manifesto() {
  const root = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const text = q('.manifesto-text')[0];

      const split = SplitText.create(text, { type: 'words', wordsClass: 'word' });
      gsap.fromTo(
        split.words,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.1,
          ease: 'none',
          scrollTrigger: { trigger: text, start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
      q('.manifesto-text .hl').forEach((hl) => {
        gsap.to(hl, { '--hl': 1, ease: 'none', scrollTrigger: { trigger: hl, start: 'top 75%', end: 'top 55%', scrub: true } });
      });

      q('.manifesto-fig').forEach((fig, i) => {
        gsap.fromTo(
          fig,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: fig, start: 'top 85%' } },
        );
        gsap.fromTo(
          fig.querySelector('img'),
          { yPercent: -12, scale: 1.15 },
          { yPercent: 12, scale: 1.15, ease: 'none', scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
        gsap.to(fig, {
          yPercent: i === 0 ? -8 : -24,
          ease: 'none',
          scrollTrigger: { trigger: q('.manifesto-figs')[0], start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      q('.patch').forEach((patch, i) => {
        gsap.fromTo(
          patch,
          { scaleY: 0, transformOrigin: '50% 100%' },
          { scaleY: 1, duration: 1.4, ease: 'expo.inOut', scrollTrigger: { trigger: patch, start: 'top 90%' } },
        );
        gsap.to(patch, {
          yPercent: i === 0 ? 18 : -10,
          ease: 'none',
          scrollTrigger: { trigger: q('.manifesto-figs')[0], start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      q('.stat').forEach((stat) => {
        const el = stat.querySelector('.stat-value');
        const target = Number(el.dataset.value);
        const decimals = Number(el.dataset.decimals);
        const counter = { v: 0 };
        gsap.to(counter, {
          v: target,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () => (el.textContent = counter.v.toFixed(decimals)),
          scrollTrigger: { trigger: stat, start: 'top 85%' },
        });
        gsap.from(stat.querySelectorAll('.stat-rule, .stat-patch'), {
          scaleX: 0,
          transformOrigin: '0% 50%',
          stagger: 0.15,
          duration: 1.4,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: stat, start: 'top 85%' },
        });
      });

      return () => split.revert();
    },
    { scope: root },
  );

  return (
    <section id="about" className="manifesto wrap" ref={root}>
      <span className="label label-red">Fig. 00 · About Aakriti</span>
      <p className="manifesto-text">
        Aakriti designs and builds <span className="hl hl-sky">homes</span>. We stay with a house from the first soil test to the day your
        family <span className="hl hl-orange">moves in</span>. We draw it, we check every beam, and we stand on site while it is built.
      </p>

      <div className="manifesto-figs">
        <span className="patch patch-a" aria-hidden="true" />
        <span className="patch patch-b" aria-hidden="true" />
        <figure className="manifesto-fig fig-a">
          <img src={img('villa-peach')} alt="Two-storey villa with a pool, finished in soft peach plaster" loading="lazy" />
          <figcaption className="mono">Fig. 00a · Lake-side villa, Udaipur</figcaption>
        </figure>
        <figure className="manifesto-fig fig-b">
          <img src={img('drawing')} alt="Aakriti engineer marking up a set of house drawings" loading="lazy" />
          <figcaption className="mono">Fig. 00b · Drawing review</figcaption>
        </figure>
      </div>

      <dl className="stats">
        {stats.map((s) => (
          <div className={`stat stat-${s.tone}`} key={s.label}>
            <span className="stat-rule" />
            <span className="stat-patch" />
            <dt className="meta">{s.label}</dt>
            <dd>
              <span className="stat-value" data-value={s.value} data-decimals={s.decimals ?? 0}>
                0
              </span>
              {s.suffix}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
