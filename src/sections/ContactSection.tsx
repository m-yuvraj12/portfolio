import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, Linkedin, Github, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/yuvraj-m-2573a1232',
  },
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/m-yuvraj12',
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-content > *',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: section, start: 'top 70%', once: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding bg-[#14151B] relative"
    >
      <div className="max-w-3xl mx-auto text-center">
        <div className="contact-content">
          <span className="font-mono text-xs text-[#00FFFF] uppercase tracking-[0.3em]">
            06 / Get In Touch
          </span>

          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl text-white mt-6 mb-4">
            Let's Build the
            <br />
            <span className="text-[#FFAA00]">Future</span>
          </h2>

          <p className="text-[#8A8F98] text-lg max-w-lg mx-auto mb-12">
            Open to opportunities in full-stack development, AI integration, and cloud architecture.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
            <a
              href="mailto:m.yuvraj.001@gmail.com"
              className="group flex items-center gap-3 px-8 py-4 bg-[#00FFFF] text-[#0D0E13] rounded-full font-medium hover:bg-[#FFAA00] transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              m.yuvraj.001@gmail.com
              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>

            <a
              href="tel:+917993469822"
              className="flex items-center gap-3 px-8 py-4 border border-white/10 text-white rounded-full hover:border-[#00FFFF]/40 hover:text-[#00FFFF] transition-all duration-300"
            >
              <Phone className="w-5 h-5" />
              +91 7993469822
            </a>
          </div>

          <div className="flex items-center justify-center gap-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 text-[#8A8F98] hover:border-[#00FFFF]/30 hover:text-[#00FFFF] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-20 pt-8 border-t border-white/5">
            <p className="font-mono text-xs text-[#8A8F98]">
              Designed & Built by Yuvraj Muthabathula
            </p>
            <p className="font-mono text-xs text-[#8A8F98]/60 mt-1">
              © 2024 All rights reserved
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
