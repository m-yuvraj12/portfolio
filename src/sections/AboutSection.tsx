import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lines = [
  'I specialize in building scalable ERP systems,',
  'AI-driven incident management tools,',
  'and high-performance web applications.',
  'Currently at GlobalLogic,',
  'I focus on bridging complex backend architectures',
  'with intuitive React frontends.',
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const textEl = textRef.current;
    if (!section || !textEl) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 70%',
        onEnter: () => {
          textEl.classList.add('is-visible');
        },
        once: true,
      });

      gsap.fromTo(
        '.about-label',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="section-padding bg-[#0D0E13] relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-20 items-start">
          <div className="about-label opacity-0">
            <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
              01 / About Me
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mt-4 leading-tight">
              Crafting Digital
              <br />
              <span className="text-[#FFAA00]">Experiences</span>
            </h2>
          </div>

          <div ref={textRef} className="about-text">
            {lines.map((line, i) => (
              <span key={i} className="line text-lg sm:text-xl lg:text-2xl text-[#8A8F98] leading-relaxed">
                {line}
              </span>
            ))}

            <div className="mt-12 flex flex-wrap gap-6">
              <div className="flex flex-col">
                <span className="font-mono text-3xl font-bold text-[#00FFFF]">2+</span>
                <span className="text-sm text-[#8A8F98] mt-1">Years Experience</span>
              </div>
              <div className="w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="font-mono text-3xl font-bold text-[#FFAA00]">5+</span>
                <span className="text-sm text-[#8A8F98] mt-1">Projects Delivered</span>
              </div>
              <div className="w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="font-mono text-3xl font-bold text-[#00FFFF]">3</span>
                <span className="text-sm text-[#8A8F98] mt-1">Certifications</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
