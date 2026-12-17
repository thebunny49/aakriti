import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap.js';

let lenis = null;

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initScroll() {
  if (lenis) return lenis;
  if (prefersReducedMotion()) return null;

  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(target) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6 });
    return;
  }
  const el = typeof target === 'string' ? document.querySelector(target) : null;
  if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
  else el?.scrollIntoView({ behavior: 'smooth' });
}
