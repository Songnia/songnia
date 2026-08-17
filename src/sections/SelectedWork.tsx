import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { selectedWork } from '../data/projects';
import type { Project } from '../data/projects';
import ProjectVisual from '../components/ProjectVisual';
import CaseStudyModal from '../components/CaseStudyModal';

gsap.registerPlugin(ScrollTrigger);

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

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
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
          },
        }
      );

      const items = listRef.current?.querySelectorAll('.animate-card');
      if (items) {
        gsap.fromTo(
          items,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.12,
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
        y: -80,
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
      id="work"
      ref={sectionRef}
      className="relative min-h-screen bg-white text-black py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left side - Vertical heading */}
          <div className="lg:col-span-2 relative">
            <div ref={headingRef} className="lg:sticky lg:top-32">
              <div className="flex lg:flex-col items-center lg:items-start gap-4">
                <span className="vertical-text lg:vertical-text font-display text-6xl lg:text-8xl font-black text-black/10 tracking-tighter">
                  WORK
                </span>
                <span className="font-display text-xl font-bold text-electric-blue">
                  01
                </span>
              </div>
            </div>
          </div>

          {/* Right side - Projects */}
          <div ref={listRef} className="lg:col-span-10">
            <div className="mb-14">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Selected <span className="text-electric-blue">Work</span>
              </h2>
              <p className="text-gray-600 max-w-2xl text-lg">
                Products I&apos;ve designed, engineered and shipped.
              </p>
            </div>

            <div className="space-y-16">
              {selectedWork.map((project) => (
                <article
                  key={project.slug}
                  className="animate-card project-card group bg-gray-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-500"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                    {/* Visual */}
                    <button
                      onClick={() => setActiveProject(project)}
                      className="relative h-64 lg:h-[26rem] overflow-hidden text-left cursor-pointer"
                      aria-label={`Open case study for ${project.name}`}
                    >
                      <div className="w-full h-full transform group-hover:scale-105 transition-transform duration-700">
                        <ProjectVisual
                          name={project.name}
                          category={project.category}
                          image={project.image}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>

                    {/* Content */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span className="text-sm text-electric-blue font-semibold">
                          {project.category}
                        </span>
                        <span className="text-xs font-mono text-gray-400">
                          {String(project.position).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl lg:text-4xl font-bold mb-4 group-hover:text-electric-blue transition-colors duration-300">
                        {project.name}
                      </h3>

                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {project.shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.role.map((r) => (
                          <span
                            key={r}
                            className="px-3 py-1 bg-black/5 rounded-full text-sm text-gray-700"
                          >
                            {r}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-black/5 rounded-full text-sm text-gray-700 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-6">
                        <button
                          onClick={() => setActiveProject(project)}
                          className="inline-flex items-center gap-2 text-sm font-bold text-black hover:text-electric-blue transition-colors"
                        >
                          View Case Study
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-electric-blue transition-colors"
                          >
                            Live Product
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* GitHub CTA */}
            <div className="mt-16 text-center">
              <a
                href="https://github.com/Songnia"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-black text-black font-semibold rounded-full hover:bg-black hover:text-white transition-all duration-300"
              >
                More on GitHub
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <CaseStudyModal
        project={activeProject ?? selectedWork[0]}
        open={activeProject !== null}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null);
        }}
      />
    </section>
  );
}