import { useEffect, useRef, useState } from 'react';
import { gsap, SplitText, useGSAP } from '../lib/gsap.js';
import { contact } from '../data/content.js';

const formatTime = () =>
  new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: contact.timeZone }).format(new Date());

export default function Contact({ brief }) {
  const root = useRef(null);
  const [time, setTime] = useState(formatTime);
  const [form, setForm] = useState({ name: '', phone: '', city: '', brief: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!brief) return;
    setForm((f) => ({ ...f, brief }));
  }, [brief]);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const split = SplitText.create(q('.contact-title')[0], { type: 'lines', mask: 'lines' });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%' } });
      tl.from(split.lines, { yPercent: 105, stagger: 0.1, duration: 1.4, ease: 'expo.out' })
        .from(q('.contact-side > *'), { y: 24, opacity: 0, stagger: 0.07, duration: 1, ease: 'expo.out' }, 0.2)
        .from(q('.field'), { y: 24, opacity: 0, stagger: 0.06, duration: 1, ease: 'expo.out' }, 0.3)
        .to(q('.contact-title .hl'), { '--hl': 1, duration: 1.1, ease: 'expo.inOut' }, 0.8)
        .from(q('.contact-patch'), { scale: 0, rotate: -20, transformOrigin: '50% 50%', stagger: 0.15, duration: 1.6, ease: 'expo.out' }, 0);
      gsap.to(q('.contact-patch-a'), { yPercent: -30, rotate: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      gsap.to(q('.contact-patch-b'), { yPercent: 25, rotate: -10, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } });
      return () => split.revert();
    },
    { scope: root },
  );

  const update = (key) => (event) => setForm((f) => ({ ...f, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    const subject = `Project enquiry from ${form.name}`;
    const body = [`Name: ${form.name}`, `Phone: ${form.phone}`, `City: ${form.city}`, '', form.brief].join('\n');
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="contact" ref={root}>
      <span className="contact-patch contact-patch-a" aria-hidden="true" />
      <span className="contact-patch contact-patch-b" aria-hidden="true" />
      <div className="wrap contact-inner">
      <span className="label label-blue">Fig. 06 · Start your home</span>
      <div className="contact-grid">
        <div>
          <h2 className="contact-title">
            Bring us a plot. We&apos;ll bring you <span className="hl hl-orange">home</span>.
          </h2>
          <div className="contact-side">
            <p className="lede">Tell us about the home you want. An Aakriti engineer, not a sales team, calls you back within one working day.</p>
            <p className="meta">
              {contact.city} {time} IST · Mon–Sat, 10:00–19:00
            </p>
            <a className="link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <a className="link" href={`tel:${contact.phone.replace(/\s/g, '')}`}>
              {contact.phone}
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <label className="field">
            <span className="meta">Name</span>
            <input required value={form.name} onChange={update('name')} autoComplete="name" />
          </label>
          <label className="field">
            <span className="meta">Phone</span>
            <input required type="tel" value={form.phone} onChange={update('phone')} autoComplete="tel" />
          </label>
          <label className="field">
            <span className="meta">City</span>
            <input value={form.city} onChange={update('city')} autoComplete="address-level2" />
          </label>
          <label className="field">
            <span className="meta">What are you building?</span>
            <textarea rows={3} value={form.brief} onChange={update('brief')} placeholder="Plot size, number of floors, where you are in the process" />
          </label>
          <div className="field field-submit">
            <button type="submit" className="btn">
              Send the brief →
            </button>
            {sent && <span className="meta">Your mail app should open with the brief filled in.</span>}
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}
