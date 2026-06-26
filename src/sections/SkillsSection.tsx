import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OrbitalBackground from '../components/OrbitalBackground';

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: 'Java', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'React.js', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'Progress 4GL', category: 'Backend' },
  { name: 'REST API', category: 'Integration' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Azure AI', category: 'Cloud' },
  { name: 'WebSockets', category: 'Realtime' },
  { name: 'Deep Learning', category: 'AI/ML' },
  { name: 'CNNs', category: 'AI/ML' },
  { name: 'NLP', category: 'AI/ML' },
  { name: 'Gemini LLM', category: 'AI/ML' },
  { name: 'Git', category: 'Tools' },
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skills-label',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.skill-pill',
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="section-padding bg-[#14151B] relative overflow-hidden"
    >
      <OrbitalBackground />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="skills-label mb-16">
          <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
            02 / Neural Capabilities
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mt-4">
            Skills & <span className="text-[#FFAA00]">Technologies</span>
          </h2>
          <p className="text-[#8A8F98] mt-4 max-w-xl">
            A comprehensive toolkit spanning frontend, backend, AI/ML, and cloud infrastructure.
          </p>
        </div>

        <div className="skills-grid flex flex-wrap gap-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="skill-pill frosted-glass px-5 py-2.5 rounded-full cursor-default group hover:bg-[#00FFFF]/10 hover:border-[#00FFFF]/30 transition-all duration-300"
            >
              <span className="text-sm text-white/80 group-hover:text-[#00FFFF] transition-colors duration-300">
                {skill.name}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { label: 'Frontend', value: 'React.js, JavaScript', color: '#00FFFF' },
            { label: 'Backend', value: 'Java, Python, Node.js', color: '#FFAA00' },
            { label: 'Database', value: 'PostgreSQL, QAD', color: '#00FFFF' },
            { label: 'AI/ML', value: 'Azure AI, Deep Learning', color: '#FFAA00' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-4 rounded-xl border border-white/5 bg-white/[0.02]"
            >
              <span
                className="font-mono text-xs uppercase tracking-wider"
                style={{ color: item.color }}
              >
                {item.label}
              </span>
              <p className="text-sm text-[#8A8F98] mt-2">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
