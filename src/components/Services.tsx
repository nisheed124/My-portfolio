
import React, { useRef, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INTERESTS = [
  {
    id: '01',
    title: 'Human Resource Management',
    category: 'Planned MBA Specialisation',
    description:
      'Interested in recruitment, talent management, employee engagement and organisational development.',
    tag: 'HR',
  },
  {
    id: '02',
    title: 'Digital Marketing',
    category: 'Planned MBA Specialisation',
    description:
      'Interested in social media marketing, content strategy, SEO and digital brand development.',
    tag: 'Marketing',
  },
  {
    id: '03',
    title: 'Data Analytics',
    category: 'Academic & Technical Background',
    description:
      'Applying data analysis, Excel, SQL and visualisation techniques to understand information and discover insights.',
    tag: 'Analytics',
  },
  {
    id: '04',
    title: 'Business Analysis',
    category: 'Career Interest',
    description:
      'Exploring business problems, analytical thinking and data-driven decision-making.',
    tag: 'Business',
  },
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      })
        .fromTo(
          titleRef.current,
          { y: 25, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
          }
        )
        .fromTo(
          '.interest-item',
          { y: 30, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '-=0.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full text-gray-100 py-24 px-6 md:px-16 lg:px-24 flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
    >
      {/* Section Heading */}
      <div
        ref={titleRef}
        className="flex flex-col items-center text-center mb-14 z-10"
      >
        <span className="text-[#a31515] font-bold uppercase text-xs md:text-sm tracking-[0.2em] mb-2">
          My Professional Interests
        </span>

        <h2 className="text-4xl md:text-6xl font-black tracking-tight uppercase text-white">
          AREAS OF INTEREST.
        </h2>

        <div className="w-16 h-1.5 bg-[#a31515] mt-3 rounded-full" />

        <p className="mt-5 max-w-2xl text-sm md:text-base text-gray-400 leading-relaxed">
          Exploring the intersection of people, marketing, technology and
          data to understand and solve business challenges.
        </p>
      </div>

      {/* Interest Cards */}
      <div className="relative w-full max-w-6xl z-10">
        <div className="red-halo" aria-hidden="true" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-7">
          {INTERESTS.map((item) => (
            <div
              key={item.id}
              className="interest-item glass glass-grid-card group relative rounded-3xl p-6 md:p-8 transition-all duration-300 hover:-translate-y-2 hover:border-red-500/40"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="glass-chip w-11 h-11 rounded-full flex items-center justify-center text-sm font-black text-gray-200">
                  {item.id}
                </span>

                <span className="glass-chip-red px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-red-300">
                  {item.tag}
                </span>
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.15em] text-red-400">
                {item.category}
              </span>

              <h3 className="text-xl md:text-2xl font-black text-white mt-3 mb-3 group-hover:text-red-400 transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                {item.description}
              </p>

              <div className="flex justify-end mt-5">
                <span className="glass-chip w-9 h-9 rounded-full flex items-center justify-center text-gray-300 group-hover:text-white group-hover:bg-red-900/50 transition-all duration-300">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
