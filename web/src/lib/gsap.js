import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

gsap.defaults({ ease: 'power3.out', duration: 1 });

export const EASE_DRAW = 'power2.inOut';
export const EASE_REVEAL = 'expo.out';

export { gsap, ScrollTrigger, SplitText, useGSAP };
