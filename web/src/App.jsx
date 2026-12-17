import { useEffect, useState } from 'react';
import { ScrollTrigger } from './lib/gsap.js';
import { initScroll, getLenis } from './lib/scroll.js';
import Loader from './components/Loader.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import BrandBand from './components/BrandBand.jsx';
import Manifesto from './components/Manifesto.jsx';
import BuildStory from './components/BuildStory.jsx';
import Services from './components/Services.jsx';
import Projects from './components/Projects.jsx';
import Places from './components/Places.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  const [brief, setBrief] = useState('');

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const lenis = initScroll();
    lenis?.stop();
    document.documentElement.classList.add('is-loading');
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.classList.remove('is-loading');
    getLenis()?.start();
    ScrollTrigger.refresh();
  }, [ready]);

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <Nav ready={ready} />
      <main>
        <Hero ready={ready} onBrief={setBrief} />
        <BrandBand />
        <Manifesto />
        <BuildStory />
        <Services />
        <Projects />
        <Places />
        <Gallery />
        <Contact brief={brief} />
      </main>
      <Footer />
    </>
  );
}
