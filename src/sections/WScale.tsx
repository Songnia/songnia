import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

const wscaleAxes = [
  'Product Strategy',
  'UX Architecture',
  'Frontend Engineering',
  'Backend Engineering',
  'AI & Automation',
  'Deployment',
  'Growth Systems',
];

export default function WScale() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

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

      const items = contentRef.current?.querySelectorAll('.fade-in-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="wscale"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-white py-20 lg:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left - Label */}
          <div className="lg:col-span-2">
            <div className="flex lg:flex-col items-center lg:items-start gap-4">
              <span className="vertical-text lg:vertical-text font-display text-6xl lg:text-8xl font-black text-white/5 tracking-tighter">
                WSCALE
              </span>
              <span className="font-display text-xl font-bold text-electric-blue">
                02
              </span>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:col-span-10">
            <div className="fade-in-item mb-12">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] text-electric-blue mb-6">
                PRODUCT ENGINEERING AT WSCALE
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-6">
                Building at <span className="text-outline">WScale</span>
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed max-w-3xl">
                Founder / Product Engineer — WScale · Cameroon · Remote.
              </p>
              <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mt-4">
                At WScale, I turn business requirements into digital products, working across
                product definition, user experience, frontend, backend, integrations, deployment
                and iteration.
              </p>
            </div>

            {/* Axes */}
            <div className="fade-in-item grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
              {wscaleAxes.map((axis) => (
                <div
                  key={axis}
                  className="glass rounded-2xl px-6 py-5 flex items-center gap-3"
                >
                  <span className="w-1.5 h-1.5 bg-electric-blue rounded-full shrink-0" />
                  <span className="text-sm font-semibold text-white/90">{axis}</span>
                </div>
              ))}
            </div>

            {/* Link */}
            <div className="fade-in-item">
              <a
                href={profile.wscaleGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-sm font-bold text-white hover:text-electric-blue transition-colors group"
              >
                WScale — GitHub Organization
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-electric-blue rounded-full opacity-50" />
      <div className="absolute bottom-40 left-10 w-1 h-1 bg-white rounded-full opacity-30" />
    </section>
  );
}