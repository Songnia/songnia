import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function LoadingScreen() {
  const containerRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate loading bar
    if (barRef.current) {
      tl.to(barRef.current, {
        width: '100%',
        duration: 1.5,
        ease: 'power2.inOut',
      });
    }

    // Fade out text
    if (textRef.current) {
      tl.to(textRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.3,
        ease: 'power2.in',
      }, '-=0.2');
    }

    // Split screen exit animation
    if (leftPanelRef.current) {
      tl.to(leftPanelRef.current, {
        y: '-100%',
        duration: 0.6,
        ease: 'power3.inOut',
      }, '+=0.1');
    }

    if (rightPanelRef.current) {
      tl.to(rightPanelRef.current, {
        y: '100%',
        duration: 0.6,
        ease: 'power3.inOut',
      }, '<');
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100] pointer-events-none">
      {/* Left panel */}
      <div ref={leftPanelRef} className="absolute inset-0 bg-black" />
      
      {/* Right panel */}
      <div ref={rightPanelRef} className="absolute inset-0 bg-black" />
      
      {/* Loading content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div ref={textRef} className="text-center">
          <h2 className="font-display text-2xl md:text-4xl font-bold text-white mb-8 tracking-wider">
            SONGNIA
          </h2>
          
          {/* Loading bar container */}
          <div className="w-48 md:w-64 h-0.5 bg-gray-800 rounded-full overflow-hidden">
            <div 
              ref={barRef}
              className="h-full bg-electric-blue rounded-full"
              style={{ width: '0%' }}
            />
          </div>
          
          <p className="text-gray-500 text-xs mt-4 tracking-widest uppercase">
            Loading Experience
          </p>
        </div>
      </div>
    </div>
  );
}
