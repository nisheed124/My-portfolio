
import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BarChart3,
  Code2,
  Dumbbell,
  GraduationCap,
  ChevronDown,
  Sparkles,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: 1,
    number: '01',
    category: 'JOB SIMULATION',
    title: 'Deloitte Data Analytics',
    organization: 'Deloitte Australia · Forage',
    period: 'March 2026',
    description:
      'Completed the Deloitte Australia Data Analytics Job Simulation through Forage, gaining practical exposure to data analysis and visualisation tasks.',
    skills: ['Excel', 'Tableau', 'Data Analytics'],
    icon: BarChart3,
    theme: 'blue',
  },
  {
    id: 2,
    number: '02',
    category: 'ACADEMIC PROJECT',
    title: 'Attendance Monitoring System',
    organization: 'BCA Academic Project',
    period: 'Academic Experience',
    description:
      'Worked on a web-based attendance management system designed to manage student attendance, leave applications, reports and teacher-student communication.',
    skills: ['React.js', 'Node.js', 'PostgreSQL'],
    icon: Code2,
    theme: 'purple',
  },
  {
    id: 3,
    number: '03',
    category: 'PRACTICAL EXPERIENCE',
    title: 'Gym Trainer',
    organization: 'Local Gym',
    period: 'Practical Experience',
    description:
      'Gained practical experience in a gym environment and developed an understanding of fitness training and gym operations.',
    skills: ['Fitness', 'Training', 'Discipline'],
    icon: Dumbbell,
    theme: 'cyan',
  },
  {
    id: 4,
    number: '04',
    category: 'CURRENT JOURNEY',
    title: 'MBA – Business Development',
    organization: 'Lovely Professional University',
    period: 'Ongoing',
    description:
      'Currently pursuing an MBA and developing interests in Human Resource Management, Digital Marketing and business strategy.',
    skills: ['Human Resources', 'Digital Marketing', 'Business Strategy'],
    icon: GraduationCap,
    theme: 'indigo',
  },
];

const themes: Record<string, string> = {
  blue: 'from-blue-950 via-[#102744] to-[#081525] border-blue-400/30',
  purple: 'from-purple-950 via-[#28183f] to-[#130d22] border-purple-400/30',
  cyan: 'from-cyan-950 via-[#10353d] to-[#091d24] border-cyan-400/30',
  indigo: 'from-indigo-950 via-[#20244b] to-[#101329] border-indigo-400/30',
};

const iconThemes: Record<string, string> = {
  blue: 'bg-blue-400/15 text-blue-300',
  purple: 'bg-purple-400/15 text-purple-300',
  cyan: 'bg-cyan-400/15 text-cyan-300',
  indigo: 'bg-indigo-400/15 text-indigo-300',
};

export default function Experience() {
  const [openCard, setOpenCard] = useState<number | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // DESKTOP ANIMATION
    mm.add('(min-width: 768px)', () => {
      const stage = document.querySelector('.experience-stage');

      const cards = gsap.utils.toArray<HTMLElement>(
        '.experience-desktop-card'
      );

      if (!stage || cards.length !== 4) return;

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      // Final 2-column layout positions
      const finalPositions = [
        { x: -280, y: -205 },
        { x: 280, y: -205 },
        { x: -280, y: 205 },
        { x: 280, y: 205 },
      ];

      // Scattered collage positions
      const spreadPositions = [
        { x: -330, y: 5, rotation: -8 },
        { x: -110, y: -25, rotation: -3 },
        { x: 110, y: 25, rotation: 4 },
        { x: 330, y: -5, rotation: 8 },
      ];

      if (reduceMotion) {
        cards.forEach((card, index) => {
          gsap.set(card, {
            x: finalPositions[index].x,
            y: finalPositions[index].y,
            rotation: 0,
            scale: 1,
            autoAlpha: 1,
          });
        });
        return;
      }

      // Start all cards stacked in the centre
      gsap.set(cards, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 0.72,
        autoAlpha: 0,
        zIndex: (index) => index + 1,
        transformOrigin: 'center center',
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      });

      // Reveal the central stack
      timeline.to(cards, {
        autoAlpha: 1,
        scale: 0.78,
        duration: 0.45,
        stagger: 0.12,
        ease: 'power2.out',
      });

      // Spread cards one by one
      cards.forEach((card, index) => {
        timeline.to(
          card,
          {
            x: spreadPositions[index].x,
            y: spreadPositions[index].y,
            rotation: spreadPositions[index].rotation,
            scale: 1,
            duration: 0.7,
            ease: 'back.out(1.3)',
          },
          index === 0 ? '>' : '>-0.35'
        );
      });

      // Pause to show the collage
      timeline.to({}, { duration: 0.8 });

      // Return cards to the centre one by one
      cards.forEach((card, index) => {
        timeline.to(
          card,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0.72,
            duration: 0.55,
            ease: 'power3.inOut',
          },
          index === 0 ? '>' : '>-0.25'
        );
      });

      // Settle into the final 2-column layout
      cards.forEach((card, index) => {
        timeline.to(
          card,
          {
            x: finalPositions[index].x,
            y: finalPositions[index].y,
            rotation: 0,
            scale: 1,
            duration: 0.7,
            ease: 'power3.out',
          },
          index === 0 ? '>' : '>-0.35'
        );
      });

      return () => {
        timeline.scrollTrigger?.kill();
        timeline.kill();
      };
    });

    // MOBILE ANIMATION
    mm.add('(max-width: 767px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>(
        '.experience-mobile-card'
      );

      if (!cards.length) return;

      const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (reduceMotion) {
        gsap.set(cards, { autoAlpha: 1, y: 0 });
        return;
      }

      gsap.set(cards, {
        autoAlpha: 0,
        y: 40,
      });

      const animation = gsap.to(cards, {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.experience-mobile-list',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      return () => {
        animation.scrollTrigger?.kill();
        animation.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#080b15] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-96 w-96 rounded-full bg-purple-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-14">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-cyan-400" />
            <span className="text-xs font-semibold tracking-[0.35em] text-cyan-400">
              EXPERIENCE & LEARNING
            </span>
          </div>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
            MY <span className="text-cyan-400">EXPERIENCE.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Every experience represents a new opportunity to learn,
            create and grow.
          </p>
        </div>

        {/* DESKTOP: Collage animation */}
        <div className="experience-stage relative hidden h-[850px] md:block">
          <div className="absolute left-1/2 top-1/2 h-[390px] w-[min(90%,520px)] -translate-x-1/2 -translate-y-1/2">

            {experiences.map((item) => {
              const Icon = item.icon;
              const isOpen = openCard === item.id;

              return (
                <article
                  key={item.id}
                  className={`experience-desktop-card absolute inset-0 overflow-hidden rounded-3xl border bg-gradient-to-br ${themes[item.theme]} p-7 shadow-2xl shadow-black/60`}
                >
                  <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/[0.07] blur-[70px]" />

                  <div className="relative flex h-full flex-col">

                    <div className="flex items-center justify-between">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconThemes[item.theme]}`}>
                        <Icon size={25} />
                      </div>

                      <span className="text-5xl font-black text-white/10">
                        {item.number}
                      </span>
                    </div>

                    <div className="mt-8">
                      <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                        {item.category}
                      </p>

                      <h3 className="text-2xl font-bold leading-tight text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm text-slate-400">
                        {item.organization}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] text-slate-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto">
                      <div className="flex items-center justify-between border-t border-white/10 pt-5">
                        <span className="text-xs text-slate-400">
                          {item.period}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenCard(isOpen ? null : item.id)
                          }
                          aria-expanded={isOpen}
                          className="flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3 py-2 text-xs text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
                        >
                          {isOpen ? 'Close' : 'Details'}
                          <ChevronDown
                            size={14}
                            className={isOpen ? 'rotate-180' : ''}
                          />
                        </button>
                      </div>

                      {isOpen && (
                        <p className="pt-3 text-xs leading-5 text-slate-300">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400" />
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* MOBILE: Separate cards */}
        <div className="experience-mobile-list grid grid-cols-1 gap-6 md:hidden">
          {experiences.map((item) => {
            const Icon = item.icon;
            const isOpen = openCard === item.id;

            return (
              <article
                key={item.id}
                className={`experience-mobile-card relative min-h-[350px] overflow-hidden rounded-3xl border bg-gradient-to-br ${themes[item.theme]} p-6`}
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${iconThemes[item.theme]}`}>
                    <Icon size={25} />
                  </div>

                  <span className="text-5xl font-black text-white/10">
                    {item.number}
                  </span>
                </div>

                <p className="mb-3 mt-8 text-[10px] font-bold tracking-[0.2em] text-cyan-300">
                  {item.category}
                </p>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-400">
                  {item.organization}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[10px] text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs text-slate-400">
                    {item.period}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setOpenCard(isOpen ? null : item.id)
                    }
                    aria-expanded={isOpen}
                    className="flex items-center gap-1 rounded-full border border-white/15 px-3 py-2 text-xs"
                  >
                    {isOpen ? 'Close' : 'Details'}
                    <ChevronDown size={14} />
                  </button>
                </div>

                {isOpen && (
                  <p className="pt-4 text-xs leading-6 text-slate-300">
                    {item.description}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6">
          <span className="text-[10px] tracking-[0.25em] text-slate-600">
            MY JOURNEY · MY GROWTH
          </span>
          <Sparkles size={18} className="text-cyan-400/60" />
        </div>
      </div>
    </section>
  );
}
