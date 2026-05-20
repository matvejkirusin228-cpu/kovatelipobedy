import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

import FilmGrainCanvas from './components/FilmGrainCanvas';
import Header from './sections/Header';
import HeroSection from './sections/HeroSection';
import HeroesSection from './sections/HeroesSection';
import FactsSection from './sections/FactsSection';
import MedalsSection from './sections/MedalsSection';
import StoriesSection from './sections/StoriesSection';
import TechSection from './sections/TechSection';
import MemorySection from './sections/MemorySection';
import ActionSection from './sections/ActionSection';
import Footer from './sections/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as any);
    };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#1A1816' }}>
      <FilmGrainCanvas />
      <Header />
      <main>
        <HeroSection />
        <HeroesSection />
        <FactsSection />
        <MedalsSection />
        <StoriesSection />
        <TechSection />
        <MemorySection />
        <ActionSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
