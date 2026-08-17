import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Briefcase } from 'lucide-react';
import { experiences } from '../data/experience';
import { visimagsProject } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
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

      const items = listRef.current?.querySelectorAll('.experience-item');
      if (items) {
        gsap.fromTo(
          items,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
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
      id="experience"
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
                  EXPERIENCE
                </span>
                <span className="font-display text-xl font-bold text-electric-blue">
                  04
                </span>
              </div>
            </div>
          </div>

          {/* Right - Timeline */}
          <div ref={listRef} className="lg:col-span-10">
            <div className="mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Experience
              </h2>
              <p className="text-gray-400 max-w-2xl text-lg">
                Shipping real products for businesses and organizations.
              </p>
            </div>

            <div className="space-y-16">
              {experiences.map((exp) => (
                <article
                  key={exp.company}
                  className="experience-item relative pl-8 border-l-2 border-white/10 hover:border-electric-blue transition-colors duration-500"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-black border-4 border-electric-blue" />

                  <div className="mb-8">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      {exp.isWScale && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-electric-blue text-black text-xs font-bold rounded-full">
                          <Briefcase className="w-3 h-3" />
                          Founder
                        </span>
                      )}
                      <h3 className="font-display text-2xl md:text-3xl font-bold">
                        {exp.company}
                      </h3>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-gray-400 mb-4">
                      <span className="font-semibold text-electric-blue">{exp.role}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full" />
                      <span className="text-sm font-mono">{exp.period}</span>
                      <span className="w-1 h-1 bg-gray-600 rounded-full" />
                      <span className="text-sm">{exp.location}</span>
                    </div>
                    <p className="text-gray-400 leading-relaxed max-w-3xl">
                      {exp.summary}
                    </p>
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-3 text-sm text-gray-400">
                        <span className="mt-1.5 w-1.5 h-1.5 shrink-0 bg-electric-blue rounded-full" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}

              {/* Visimags feature within SEM-PRODUCTION */}
              <article className="experience-item glass rounded-3xl p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.2em] text-electric-blue uppercase mb-4">
                      From product requirements to real-world testing
                    </p>
                    <h4 className="font-display text-2xl lg:text-3xl font-bold mb-3">
                      Visimags
                    </h4>
                    <p className="text-gray-400 max-w-2xl leading-relaxed">
                      Business web application delivered end-to-end — requirements analysis,
                      specification, interface design, development, production deployment,
                      Alpha/Beta testing in the field, iteration and maintenance.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-electric-blue border border-electric-blue/30 rounded-full px-4 py-2">
                      Key Project
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {visimagsProject.role.map((r) => (
                    <span
                      key={r}
                      className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-300"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}