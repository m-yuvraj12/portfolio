import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, Trophy, Star, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const achievements = [
  {
    icon: Award,
    title: 'Azure AI Engineer Associate',
    org: 'Microsoft',
    description: 'Certified in designing and implementing AI solutions on Microsoft Azure.',
    color: '#00FFFF',
  },
  {
    icon: Trophy,
    title: 'QAD Hackathon Winner',
    org: 'GlobalLogic',
    description: 'Idea selected for large-scale real-time implementation in QAD ERP systems.',
    color: '#FFAA00',
  },
  {
    icon: Star,
    title: 'QAD Recognition',
    org: 'GlobalLogic',
    description: 'Appreciated for completing crucial tasks on time and fast customer issue resolution.',
    color: '#00FFFF',
  },
  {
    icon: Users,
    title: 'Event Organizer',
    org: 'CVR College',
    description: 'Organized various college events while actively participating in multiple activities.',
    color: '#FFAA00',
  },
  {
    icon: Trophy,
    title: '4th Place Coding Competition',
    org: 'CVR College',
    description: 'Secured 4th prize in the college-level coding competition.',
    color: '#00FFFF',
  },
];

export default function AchievementsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ach-label',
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
        '.ach-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.ach-grid', start: 'top 80%', once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="section-padding bg-[#0D0E13] relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="ach-label mb-16">
          <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
            05 / Milestones
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mt-4">
            Achievements & <span className="text-[#FFAA00]">Certifications</span>
          </h2>
        </div>

        <div className="ach-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach) => {
            const Icon = ach.icon;
            return (
              <div
                key={ach.title}
                className="ach-card group p-6 rounded-2xl border border-white/5 bg-[#14151B]/50 hover:border-[#00FFFF]/20 transition-all duration-500"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${ach.color}15` }}
                >
                  <Icon
                    className="w-5 h-5"
                    style={{ color: ach.color }}
                  />
                </div>

                <h3 className="text-lg font-medium text-white mb-1">
                  {ach.title}
                </h3>
                <p
                  className="font-mono text-xs mb-3"
                  style={{ color: ach.color }}
                >
                  {ach.org}
                </p>
                <p className="text-sm text-[#8A8F98] leading-relaxed">
                  {ach.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
