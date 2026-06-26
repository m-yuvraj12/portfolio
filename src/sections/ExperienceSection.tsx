import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap, Zap, Monitor, Server } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    type: 'work',
    company: 'GlobalLogic',
    role: 'Full Stack Developer',
    period: 'March 2024 – Present',
    location: 'Bangalore, India',
    skills: 'Java, Python, ReactJs & PostgreSQL',
    highlights: [
      {
        icon: Zap,
        text: 'Introduced an AI module that suggests solutions based on ticket titles/descriptions, reducing resolution time significantly.',
      },
      {
        icon: Monitor,
        text: 'Built web UIs and dashboards interacting with QAD backend via REST APIs.',
      },
      {
        icon: Server,
        text: 'Monitored app logs, performance, and database health across full-stack systems.',
      },
    ],
  },
  {
    type: 'education',
    institution: 'CVR College of Engineering',
    degree: 'Bachelor of Engineering',
    field: 'Electronics and Communication Engineering',
    period: 'Aug. 2019 – July 2023',
    location: 'Bangalore, India',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.exp-label',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 70%', once: true },
        }
      );

      gsap.fromTo(
        '.exp-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: { trigger: '.exp-timeline', start: 'top 80%', once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="section-padding bg-[#0D0E13] relative"
    >
      <div className="max-w-5xl mx-auto">
        <div className="exp-label mb-16">
          <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
            03 / Journey
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mt-4">
            Experience & <span className="text-[#FFAA00]">Education</span>
          </h2>
        </div>

        <div className="exp-timeline relative">
          {/* Timeline line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#00FFFF]/50 via-[#FFAA00]/30 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`exp-card relative flex items-start gap-6 lg:gap-12 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#00FFFF] ring-4 ring-[#0D0E13] z-10 mt-2" />

                {/* Spacer for alternating layout */}
                <div className="hidden lg:block lg:w-1/2" />

                {/* Content */}
                <div className="ml-14 lg:ml-0 lg:w-1/2">
                  <div className="p-6 rounded-2xl border border-white/5 bg-[#14151B]/50 hover:border-[#00FFFF]/20 transition-all duration-500">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-[#00FFFF]/10">
                          {exp.type === 'work' ? (
                            <Briefcase className="w-4 h-4 text-[#00FFFF]" />
                          ) : (
                            <GraduationCap className="w-4 h-4 text-[#FFAA00]" />
                          )}
                        </div>
                        <div>
                          <h3 className="text-lg font-medium text-white">
                            {exp.type === 'work' ? exp.company : exp.institution}
                          </h3>
                          <p className="text-sm text-[#8A8F98]">
                            {exp.type === 'work' ? exp.role : exp.degree}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-xs text-[#FFAA00] whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>

                    {exp.type === 'work' && (
                      <>
                        <p className="text-xs text-[#8A8F98] mb-4 font-mono">
                          {exp.skills}
                        </p>
                        <div className="space-y-3">
                          {exp.highlights?.map((h, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02]"
                            >
                              <h.icon className="w-4 h-4 text-[#00FFFF] mt-0.5 shrink-0" />
                              <p className="text-sm text-[#8A8F98]">{h.text}</p>
                            </div>
                          ))}
                        </div>
                      </>
                    )}

                    {exp.type === 'education' && (
                      <p className="text-sm text-[#8A8F98]">{exp.field}</p>
                    )}

                    <p className="text-xs text-[#8A8F98]/60 mt-3 flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-[#8A8F98]/40" />
                      {exp.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
