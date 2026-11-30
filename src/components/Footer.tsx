
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE, SOCIALS } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

gsap.registerPlugin(ScrollTrigger);

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      });

      timeline
        .fromTo(
          '.footer-brand',
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
          }
        )
        .fromTo(
          '.footer-social',
          { y: 20, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
          },
          '-=0.35'
        )
        .fromTo(
          '.footer-links, .footer-copyright',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
          },
          '-=0.3'
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="glass-bar w-full text-white py-14 px-6 md:px-16 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Brand */}
        <div className="footer-brand flex flex-col items-center md:items-start gap-1">
          <a
            href="/"
            className="text-2xl font-black tracking-tight uppercase flex items-center transition-transform duration-300 hover:scale-105"
          >
            <span className="text-red-600 drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
              {SITE.name.charAt(0)}
            </span>
            <span>{SITE.name.slice(1)}.</span>
          </a>

          <p className="text-[11px] text-gray-400 font-mono tracking-widest uppercase">
            {SITE.role}
          </p>
        </div>

        {/* Social Links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIALS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social glass-chip px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider text-gray-300 hover:text-white transition-all duration-300 hover:scale-110 hover:-translate-y-1"
            >
              {social.label}
            </a>
          ))}
        </div>

        {/* Navigation and Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="footer-links flex flex-wrap items-center justify-center gap-5 text-xs text-gray-400 uppercase tracking-widest font-bold">
            <a href="#about" className="hover:text-red-500 transition-colors duration-300">
              About
            </a>

            <a href="#skills" className="hover:text-red-500 transition-colors duration-300">
              Skills
            </a>

            <a href="#projects" className="hover:text-red-500 transition-colors duration-300">
              Projects
            </a>

            <a href="#services" className="hover:text-red-500 transition-colors duration-300">
              Interests
            </a>

            <a href="#contact" className="hover:text-red-500 transition-colors duration-300">
              Contact
            </a>
          </div>

          <div className="footer-copyright text-[11px] text-gray-500 font-mono uppercase tracking-wider">
            &copy; {CURRENT_YEAR} {SITE.name}. All rights reserved.
          </div>
        </div>

      </div>
    </footer>
  );
};
