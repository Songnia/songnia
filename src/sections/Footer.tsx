import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Mail, MapPin, Phone, Send, Github, Download } from 'lucide-react';
import { profile } from '../data/profile';
import { LINKEDIN_URL } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

const footerNav = [
  { label: 'Home', href: '#hero' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
];

const socialLinks = [
  { label: 'GitHub', href: profile.github },
  ...(LINKEDIN_URL ? [{ label: 'LinkedIn', href: LINKEDIN_URL }] : []),
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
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
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen bg-black text-white py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">

        {/* Big heading */}
        <div className="overflow-hidden mb-12 lg:mb-16">
          <h2
            ref={headingRef}
            className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.95]"
          >
            LET&apos;S BUILD <span className="text-outline">SOMETHING USEFUL</span>
          </h2>
        </div>

        {/* Availability */}
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left - Contact */}
          <div>
            <div className="fade-in-item mb-12">
              <p className="text-lg text-gray-400 leading-relaxed mb-6">
                Open to remote Product Engineering, Full-Stack and Technical Product
                opportunities.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-300">
                  <MapPin className="w-5 h-5 text-electric-blue" />
                  {profile.basedLine} · {profile.remoteLine}
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-4 text-gray-300 hover:text-electric-blue transition-colors"
                >
                  <Mail className="w-5 h-5 text-electric-blue" />
                  {profile.email}
                </a>
                <a
                  href="tel:+237654725521"
                  className="flex items-center gap-4 text-gray-300 hover:text-electric-blue transition-colors"
                >
                  <Phone className="w-5 h-5 text-electric-blue" />
                  +237 654 725 521
                </a>
              </div>
            </div>

            {/* CTA row */}
            <div className="fade-in-item flex flex-wrap gap-4 mb-12">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-3 px-8 py-4 bg-electric-blue text-black font-semibold rounded-full hover:bg-white transition-colors duration-300"
              >
                Email Me
                <Send className="w-4 h-4" />
              </a>
              {LINKEDIN_URL && (
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300"
                >
                  LinkedIn
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={profile.resumeFile}
                download
                className="inline-flex items-center gap-3 px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300"
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </div>

            {/* Contact form */}
            <form onSubmit={handleSubmit} className="fade-in-item space-y-4">
              {submitted ? (
                <div className="p-6 bg-electric-blue/10 border border-electric-blue/30 rounded-2xl text-center">
                  <p className="text-electric-blue font-semibold">
                    Thank you for your message! I&apos;ll get back to you soon.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-electric-blue transition-colors"
                      required
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-gray-500 focus:outline-none focus:border-electric-blue transition-colors"
                      required
                    />
                  </div>
                  <textarea
                    placeholder="Your message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-3xl text-white placeholder:text-gray-500 focus:outline-none focus:border-electric-blue transition-colors resize-none"
                    required
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-electric-blue text-black font-semibold rounded-full hover:bg-white transition-colors duration-300 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </>
              )}
            </form>
          </div>

          {/* Right - Navigation & Social */}
          <div className="lg:pl-12">
            <div className="fade-in-item mb-12">
              <h3 className="font-display text-xl font-bold mb-6 text-gray-400">Navigation</h3>
              <nav className="space-y-3">
                {footerNav.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="block font-display text-2xl font-bold hover:text-electric-blue transition-colors link-underline w-fit"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="fade-in-item mb-12">
              <h3 className="font-display text-xl font-bold mb-6 text-gray-400">Social</h3>
              <div className="space-y-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-electric-blue transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="fade-in-item">
              <h3 className="font-display text-xl font-bold mb-6 text-gray-400">Languages</h3>
              <div className="space-y-3">
                {profile.languages.map((lang) => (
                  <p key={lang.label} className="text-gray-300">
                    <span className="font-semibold">{lang.label}</span>
                    <span className="text-gray-500"> — {lang.level}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="fade-in-item mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">{profile.cvBaseline}</p>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute top-40 right-20 w-2 h-2 bg-electric-blue rounded-full opacity-50" />
      <div className="absolute bottom-60 left-10 w-1 h-1 bg-white rounded-full opacity-30" />
    </footer>
  );
}