import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { processSteps } from '../data/skills';

gsap.registerPlugin(ScrollTrigger);

export default function HowIBuild() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            end: 'top 30%',
            scrub: 1,
          },
        }
      );

      const items = listRef.current?.querySelectorAll('.process-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: listRef.current,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      gsap.to(headingRef.current, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative bg-white text-black py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left - Vertical heading */}
          <div className="lg:col-span-2 relative">
            <div ref={headingRef} className="lg:sticky lg:top-32">
              <div className="flex lg:flex-col items-center lg:items-start gap-4">
                <span className="vertical-text lg:vertical-text font-display text-6xl lg:text-8xl font-black text-black/10 tracking-tighter">
                  HOW I BUILD
                </span>
                <span className="font-display text-xl font-bold text-electric-blue">
                  03
                </span>
              </div>
            </div>
          </div>

          {/* Right - Steps */}
          <div ref={listRef} className="lg:col-span-10">
            <div className="mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                How I <span className="text-electric-blue">Build</span>
              </h2>
              <p className="text-gray-600 max-w-2xl text-lg">
                From business problem to shipped product — the full loop.
              </p>
            </div>

            <div className="space-y-0">
              {processSteps.map((step, index) => (
                <div key={step.number} className="process-item">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10 py-8 lg:py-10 border-t border-black/10 last:border-b">
                    <span className="font-display text-5xl lg:text-7xl font-black text-black/10 w-28 shrink-0">
                      {step.number}
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl lg:text-3xl font-bold mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 max-w-xl">{step.description}</p>
                    </div>
                    {index < processSteps.length - 1 && (
                      <ArrowDown className="w-6 h-6 text-black/20 shrink-0 lg:rotate-0 rotate-90" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}