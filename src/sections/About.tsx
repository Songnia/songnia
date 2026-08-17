import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Download } from 'lucide-react';
import { profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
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

      const contentElements = contentRef.current?.querySelectorAll('.fade-in-item');
      if (contentElements) {
        gsap.fromTo(
          contentElements,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      gsap.to(headingRef.current, {
        y: -100,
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
      id="about"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-white py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left - Vertical heading */}
          <div className="lg:col-span-2 relative">
            <div ref={headingRef} className="lg:sticky lg:top-32">
              <div className="flex lg:flex-col items-center lg:items-start gap-4">
                <span className="vertical-text lg:vertical-text font-display text-6xl lg:text-8xl font-black text-white/5 tracking-tighter">
                  ABOUT
                </span>
                <span className="font-display text-xl font-bold text-electric-blue">
                  06
                </span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div ref={contentRef} className="lg:col-span-10">
            <div className="fade-in-item mb-10">
              <p className="inline-flex items-center gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 text-electric-blue" />
                {profile.basedLine} · {profile.remoteLine}
              </p>
            </div>

            <div className="fade-in-item mb-12">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-8">
                I&apos;m a <span className="text-electric-blue">Product Engineer</span> based in
                Douala, Cameroon.
              </h2>

              <div className="space-y-5 text-lg text-gray-400 leading-relaxed max-w-3xl">
                <p>
                  My path started with academic software projects and evolved into building real
                  digital products for businesses and organizations.
                </p>
                <p>
                  Today, through WScale and professional projects, I work across the full product
                  lifecycle — understanding business requirements, structuring products,
                  designing user experiences, engineering frontend and backend systems, deploying
                  them and improving them through real-world feedback.
                </p>
                <p>
                  I&apos;m particularly interested in product engineering, SaaS,
                  AI-assisted software development and business automation.
                </p>
              </div>
            </div>

            {/* Languages */}
            <div className="fade-in-item mb-12">
              <h3 className="font-display text-sm font-bold tracking-[0.2em] text-gray-500 uppercase mb-4">
                Languages
              </h3>
              <div className="flex flex-wrap gap-4">
                {profile.languages.map((lang) => (
                  <div
                    key={lang.label}
                    className="glass rounded-2xl px-6 py-4 flex items-center gap-3"
                  >
                    <span className="text-sm font-bold text-white">{lang.label}</span>
                    <span className="w-1 h-1 bg-electric-blue rounded-full" />
                    <span className="text-sm text-gray-400">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="fade-in-item">
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black font-semibold rounded-full hover:bg-electric-blue transition-colors duration-300 group"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-white/5 rounded-full" />
      <div className="absolute bottom-40 left-10 w-20 h-20 border border-white/5 rounded-full" />
    </section>
  );
}