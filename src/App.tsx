import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LoadingScreen from './sections/LoadingScreen';
import Hero from './sections/Hero';
import SelectedWork from './sections/SelectedWork';
import WScale from './sections/WScale';
import HowIBuild from './sections/HowIBuild';
import Experience from './sections/Experience';
import TechnicalToolbox from './sections/TechnicalToolbox';
import About from './sections/About';
import EarlyWork from './sections/EarlyWork';
import Footer from './sections/Footer';
import Navigation from './sections/Navigation';
import CustomCursor from './sections/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      const ctx = gsap.context(() => {
        ScrollTrigger.refresh();
      }, mainRef);

      return () => ctx.revert();
    }
  }, [isLoading]);

  return (
    <div className="relative">
      {isLoading && <LoadingScreen />}

      {!isLoading && (
        <>
          <CustomCursor />
          <Navigation />

          <main ref={mainRef} className="relative">
            <Hero />
            <SelectedWork />
            <WScale />
            <HowIBuild />
            <Experience />
            <TechnicalToolbox />
            <About />
            <EarlyWork />
            <Footer />
          </main>
        </>
      )}
    </div>
  );
}

export default App;