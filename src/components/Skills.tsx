
import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILL_CARDS } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Skills: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-row',
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="w-full bg-[#08090d] text-white pt-16 pb-14 px-6 md:px-16 lg:px-24"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-cyan-400 text-xs uppercase tracking-[0.3em] mb-4">
            What I Work With
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            My Skills<span className="text-cyan-400">.</span>
          </h2>
        </div>

        {/* Skills List */}
        <div className="border-t border-white/10">
          {SKILL_CARDS.map((skill, index) => (
            <div
              key={skill.name}
              className="skill-row group border-b border-white/10"
            >
              <div className="relative flex items-center gap-5 md:gap-10 py-5 md:py-6 cursor-pointer">

                {/* Number */}
                <span className="text-gray-600 text-xs w-6 shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Skill name */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-medium tracking-tight text-gray-500 transition-all duration-500 group-hover:text-white group-hover:translate-x-2">
                    {skill.name}
                  </h3>

                  {/* Details appear on hover */}
                  <div className="grid grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 transition-all duration-500">
                    <div className="overflow-hidden">
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                        <span className="text-gray-400 text-xs md:text-sm">
                          {skill.category}
                        </span>

                        <span className="text-cyan-400 text-[10px] uppercase tracking-widest font-bold">
                          {skill.level}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <ArrowUpRight
                  size={19}
                  className="text-gray-700 shrink-0 transition-all duration-500 group-hover:text-cyan-400 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-xs text-gray-600 uppercase tracking-widest">
          Technical & Professional Skills
        </div>

      </div>
    </section>
  );
};
