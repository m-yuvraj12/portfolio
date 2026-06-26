import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AuroraVeil from '../components/AuroraVeil';
import { MapPin, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        '.hero-name',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      )
        .fromTo(
          '.hero-subtitle',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          '.hero-location',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
          '-=0.3'
        )
        .fromTo(
          '.hero-scroll',
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: 'power2.out' },
          '-=0.2'
        );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
      <AuroraVeil />

      <div
        ref={contentRef}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        <p className="hero-subtitle font-mono text-xs sm:text-sm text-[#00FFFF] uppercase tracking-[0.3em] mb-4 opacity-0">
          Full Stack Developer
        </p>

        <h1 className="hero-name font-display text-5xl sm:text-6xl lg:text-7xl text-white mb-6 opacity-0 leading-[1.1]">
          Yuvraj
          <br />
          Muthabathula
        </h1>

        <p className="hero-subtitle text-base sm:text-lg text-[#8A8F98] mb-4 opacity-0 max-w-xl mx-auto">
          Building scalable ERP systems, AI-driven tools, and high-performance
          web applications
        </p>

        <div className="hero-location flex items-center justify-center gap-2 text-[#8A8F98] mb-10 opacity-0">
          <MapPin className="w-4 h-4 text-[#FFAA00]" />
          <span className="text-sm">Bangalore, India</span>
        </div>

        <button
          onClick={scrollToProjects}
          className="hero-cta group inline-flex items-center gap-2 px-8 py-3 bg-transparent border border-[#00FFFF]/40 text-[#00FFFF] rounded-full text-sm font-medium hover:bg-[#00FFFF]/10 hover:border-[#00FFFF] transition-all duration-300 opacity-0"
        >
          View My Work
          <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform duration-300" />
        </button>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 z-10 opacity-0">
        <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-[#00FFFF] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
