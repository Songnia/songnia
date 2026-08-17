import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Trophy, ExternalLink, Github } from 'lucide-react';
import { education, achievements } from '../data/education';
import { academicProjects } from '../data/projects';

gsap.registerPlugin(ScrollTrigger);

export default function EarlyWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      const cards = gridRef.current?.querySelectorAll('.early-card');
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: gridRef.current,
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
      id="early"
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
                  EARLY WORK
                </span>
                <span className="font-display text-xl font-bold text-electric-blue">
                  07
                </span>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div ref={gridRef} className="lg:col-span-10">
            <div className="mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Early Work &amp; <span className="text-electric-blue">Achievements</span>
              </h2>
              <p className="text-gray-600 max-w-2xl text-lg">
                Where the product mindset started.
              </p>
            </div>

            {/* Education */}
            <div className="early-card mb-12">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold mb-5">
                <GraduationCap className="w-5 h-5 text-electric-blue" />
                Education
              </h3>
              <div className="space-y-4">
                {education.map((ed) => (
                  <div
                    key={ed.school}
                    className="p-6 rounded-2xl bg-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-display font-bold text-lg">{ed.school}</p>
                      <p className="text-gray-600 text-sm mt-1">{ed.degree}</p>
                    </div>
                    <span className="text-sm font-mono text-gray-400">{ed.period}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <div className="early-card mb-12">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold mb-5">
                <Trophy className="w-5 h-5 text-electric-blue" />
                Awards
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {achievements.map((ach) => (
                  <div key={ach.title} className="p-6 rounded-2xl bg-gray-50">
                    <p className="text-sm font-semibold text-electric-blue mb-2">{ach.year}</p>
                    <p className="font-display font-bold mb-3">{ach.title}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Early projects */}
            <div className="early-card">
              <h3 className="font-display text-xl font-bold mb-5">Early Projects</h3>
              <div className="space-y-6">
                {academicProjects.map((proj) => (
                  <div
                    key={proj.slug}
                    className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-0 bg-gray-50 rounded-2xl overflow-hidden"
                  >
                    <div className="h-40 md:h-auto overflow-hidden">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6 flex flex-col justify-center">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm text-electric-blue font-semibold">
                          {proj.category}
                        </span>
                        <span className="text-sm text-gray-400">{proj.year}</span>
                      </div>
                      <p className="font-display text-xl font-bold mb-2">{proj.title}</p>
                      <p className="text-gray-600 text-sm leading-relaxed mb-4">
                        {proj.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {proj.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-white border border-black/10 rounded-full text-xs text-gray-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-5">
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold hover:text-electric-blue transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          Code
                        </a>
                        {proj.demo !== '#' && (
                          <a
                            href={proj.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold hover:text-electric-blue transition-colors"
                          >
                            <ExternalLink className="w-4 h-4" />
                            Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}