import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'AI Incident Management System',
    image: '/project1.jpg',
    description:
      'An AI-driven system for automating IT ticket classification and prioritization using Natural Language Processing and Gemini LLM. Features real-time search, sorting, and filtering.',
    tech: ['React.js', 'Java', 'PostgreSQL', 'Gemini', 'Docker', 'WebSockets'],
    highlights: [
      'Auto-categorizes incidents using NLP & LLMs',
      'Responsive React.js + Material UI frontend',
      'Scalable Java backend with PostgreSQL',
      'Real-time search and status tracking',
    ],
  },
  {
    title: 'Skin Cancer Classification',
    image: '/project2.jpg',
    description:
      'A deep learning-based model to classify different types of skin cancer from dermatoscopic images using CNNs with transfer learning.',
    tech: ['Python', 'React.js', 'CNNs', 'ResNet50', 'EfficientNet', 'VGG16'],
    highlights: [
      '80%+ accuracy across cancer categories',
      'Transfer learning with ResNet50 & EfficientNet',
      'Data augmentation & preprocessing pipeline',
      'Interactive web-based classification UI',
    ],
  },
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.proj-label',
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
        '.proj-card',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: { trigger: '.proj-grid', start: 'top 80%', once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section-padding bg-[#14151B] relative"
    >
      <div className="max-w-6xl mx-auto">
        <div className="proj-label mb-16">
          <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
            04 / Featured Work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-white mt-4">
            Highlighted <span className="text-[#FFAA00]">Projects</span>
          </h2>
          <p className="text-[#8A8F98] mt-4 max-w-xl">
            A selection of projects showcasing full-stack development, AI integration, and deep learning expertise.
          </p>
        </div>

        <div className="proj-grid grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="proj-card group">
              {/* Dual-Layer Hover Reveal */}
              <div className="reveal-container rounded-2xl overflow-hidden">
                {/* Visible image layer */}
                <div className="img-visible">
                  <div
                    className="img-inner aspect-video bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                </div>

                {/* Hidden image layer (slides in from below) */}
                <div className="img-hidden">
                  <div
                    className="img-inner aspect-video bg-cover bg-center"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                </div>

                {/* Content layer (revealed on hover) */}
                <div className="content-layer absolute inset-0 z-10">
                  <h3 className="text-2xl font-bold text-[#0D0E13] mb-2">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 justify-center px-6">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 text-xs font-mono bg-[#0D0E13] text-[#FFAA00] rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project info below card */}
              <div className="mt-5 px-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-medium text-white group-hover:text-[#00FFFF] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-[#00FFFF]/10 text-[#8A8F98] hover:text-[#00FFFF] transition-all duration-300">
                      <Github className="w-4 h-4" />
                    </button>
                    <button className="p-2 rounded-lg bg-white/5 hover:bg-[#00FFFF]/10 text-[#8A8F98] hover:text-[#00FFFF] transition-all duration-300">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-[#8A8F98] mb-3">{project.description}</p>
                <div className="space-y-2">
                  {project.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00FFFF]" />
                      <span className="text-xs text-[#8A8F98]">{h}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-mono border border-white/10 text-[#8A8F98] rounded-full"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .reveal-container {
          display: grid;
          grid-template-areas: 'stack';
          overflow: hidden;
          position: relative;
        }
        .reveal-container > * {
          grid-area: stack;
        }
        .img-visible {
          overflow: hidden;
          will-change: transform;
          z-index: 2;
        }
        .img-hidden {
          overflow: hidden;
          will-change: transform;
          z-index: 3;
        }
        .img-inner {
          transition: transform 0.5s cubic-bezier(0.77, 0, 0.175, 1);
        }
        .reveal-container:hover .img-visible .img-inner {
          transform: translateY(-100%);
        }
        .reveal-container:hover .img-hidden .img-inner {
          transform: translateY(100%);
        }
        .content-layer {
          clip-path: inset(100% 0 0 0);
          background-color: #FFAA00;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: #0D0E13;
          z-index: 1;
          transition: clip-path 0.5s cubic-bezier(0.77, 0, 0.175, 1);
        }
        .reveal-container:hover .content-layer {
          clip-path: inset(0 0 0 0);
        }
      `}</style>
    </section>
  );
}
