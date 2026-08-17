import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, Download, ArrowRight, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { LINKEDIN_URL } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  { icon: Github, href: profile.github, label: 'GitHub' },
  ...(LINKEDIN_URL
    ? [{ icon: Linkedin, href: LINKEDIN_URL, label: 'LinkedIn' }]
    : []),
  { icon: Mail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(
          [headingRef.current, imageRef.current, metaRef.current, socialsRef.current],
          { opacity: 1, x: 0, y: 0 }
        );
        if (headingRef.current) {
          gsap.set(headingRef.current.querySelectorAll('.heading-line'), {
            opacity: 1,
            y: 0,
          });
        }
        if (imageRef.current) {
          gsap.set(imageRef.current, { clipPath: 'circle(150% at 50% 50%)' });
        }
        if (socialsRef.current) {
          gsap.set(socialsRef.current.querySelectorAll('.social-link'), {
            opacity: 1,
            x: 0,
          });
        }
        return;
      }

      const tl = gsap.timeline({ delay: 2.2 });

      const headingLines = headingRef.current?.querySelectorAll('.heading-line');
      if (headingLines && headingLines.length > 0) {
        tl.fromTo(
          headingLines,
          { y: 110, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.14, ease: 'power3.out' }
        );
      }

      if (imageRef.current) {
        tl.fromTo(
          imageRef.current,
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(150% at 50% 50%)', duration: 1.2, ease: 'power3.inOut' },
          '-=0.6'
        );
      }

      if (metaRef.current) {
        tl.fromTo(
          metaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          '-=0.4'
        );
      }

      const socialEls = socialsRef.current?.querySelectorAll('.social-link');
      if (socialEls && socialEls.length > 0) {
        tl.fromTo(
          socialEls,
          { opacity: 0, x: 30 },
          { opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
          '-=0.3'
        );
      }

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          if (sectionRef.current) {
            gsap.set(sectionRef.current, {
              opacity: 1 - progress * 1.5,
              y: -progress * 100,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-black overflow-hidden"
    >
      <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-12 gap-0">

        {/* Left side - Typography */}
        <div className="lg:col-span-6 flex flex-col justify-center px-6 md:px-12 lg:px-16 py-20 lg:py-0 order-2 lg:order-1">
          <div ref={headingRef}>
            {/* Eyebrow */}
            <div className="heading-line overflow-hidden mb-6">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.3em] text-electric-blue">
                {profile.eyebrow}
              </p>
            </div>

            {/* Name */}
            <div className="heading-line overflow-hidden mb-8">
              <p className="font-display text-sm font-medium tracking-[0.2em] text-gray-400">
                {profile.name}
              </p>
            </div>

            {/* Headline */}
            <div className="overflow-hidden">
              <h1 className="heading-line font-display text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.95] tracking-tight">
                I TURN
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="heading-line font-display text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95] tracking-tight text-outline">
                BUSINESS
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="heading-line font-display text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[0.95] tracking-tight">
                PROBLEMS
              </h1>
            </div>
            <div className="overflow-hidden">
              <h1 className="heading-line font-display text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95] tracking-tight text-outline">
                INTO PRODUCTS
              </h1>
            </div>
          </div>

          {/* Description */}
          <div className="mt-8 overflow-hidden">
            <p className="heading-line text-gray-400 text-lg md:text-xl max-w-lg">
              {profile.descriptionShort}
            </p>
          </div>

          {/* Meta: location & availability */}
          <div ref={metaRef} className="heading-line mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="inline-flex items-center gap-2 text-sm text-gray-300">
              <MapPin className="w-4 h-4 text-electric-blue" />
              {profile.location}
            </span>
            <span className="hidden sm:block w-1 h-1 bg-gray-600 rounded-full" />
            <span className="inline-flex items-center gap-2 text-sm text-gray-300">
              <span className="relative flex h-2 w-2">
                <span className="status-dot absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-blue"></span>
              </span>
              {profile.remoteAvailability}
            </span>
          </div>

          {/* CTAs */}
          <div className="heading-line mt-8 flex flex-wrap gap-4">
            <a
              href="#work"
              className="btn-primary inline-flex items-center gap-2"
            >
              View Selected Work
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              View Resume
            </a>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="lg:col-span-6 relative order-1 lg:order-2 min-h-[50vh] lg:min-h-screen">
          <div
            ref={imageRef}
            className="absolute inset-0"
            style={{ clipPath: 'circle(0% at 50% 50%)' }}
          >
            <img
              src="/hero-portrait.jpeg"
              alt="Portrait of Songnia Wilfried Tresor, Product Engineer"
              className="w-full h-full object-cover object-center grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent lg:from-black/50 lg:via-transparent" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-6 md:px-12 lg:px-16 py-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div ref={socialsRef} className="flex items-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link text-gray-400 hover:text-electric-blue transition-colors duration-300"
                aria-label={social.label}
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-500 tracking-wide">
            {profile.basedLine} · {profile.remoteLine}
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-2 h-2 bg-electric-blue rounded-full opacity-50" />
      <div className="absolute bottom-40 left-10 w-1 h-1 bg-white rounded-full opacity-30" />
    </section>
  );
}