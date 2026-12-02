
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  GraduationCap,
  BriefcaseBusiness,
  BarChart3,
  Target,
  ArrowUpRight,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const journey = [
  {
    date: '2025',
    title: 'BCA Graduate',
    subtitle: 'Amrita Vishwa Vidyapeetham',
    description:
      'Completed my Bachelor of Computer Applications with a specialisation in Data Science at Amrita Vishwa Vidyapeetham, Mysuru.',
    icon: GraduationCap,
    number: '01',
    side: 'left',
  },
  {
    date: 'MBA JOURNEY',
    title: 'Pursuing MBA',
    subtitle: 'Lovely Professional University',
    description:
      'Currently pursuing my MBA, developing knowledge in management, business strategy and organisational practices.',
    icon: BriefcaseBusiness,
    number: '02',
    side: 'right',
  },
  {
    date: 'MARCH 2026',
    title: 'Deloitte Job Simulation',
    subtitle: 'Deloitte Australia · Forage',
    description:
      'Completed a Data Analytics virtual job simulation, gaining practical exposure to data analysis and visualisation using Excel and Tableau.',
    icon: BarChart3,
    number: '03',
    side: 'left',
  },
  {
    date: 'MY NEXT CHAPTER',
    title: 'Building My Future',
    subtitle: 'HR · Digital Marketing · Business',
    description:
      'Exploring opportunities to combine people management, creativity and analytical thinking to create meaningful business impact.',
    icon: Target,
    number: '04',
    side: 'right',
  },
];

export default function MyJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;

    if (!section || !path) return;

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (reducedMotion) {
        gsap.set('.journey-card, .journey-dot, .journey-heading', {
          opacity: 1,
          clearProps: 'all',
        });
        gsap.set(path, { strokeDashoffset: 0 });
        return;
      }

      const pathLength = path.getTotalLength();

      gsap.set(path, {
        strokeDasharray: pathLength,
        strokeDashoffset: pathLength,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 65%',
          end: 'bottom 75%',
          scrub: 1,
        },
      });

      gsap.from('.journey-heading', {
        y: 55,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
        },
      });

      gsap.utils.toArray<HTMLElement>('.journey-card').forEach((card) => {
        const direction = card.dataset.side === 'left' ? -65 : 65;

        gsap.from(card, {
          x: direction,
          y: 35,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.journey-dot').forEach((dot) => {
        gsap.from(dot, {
          scale: 0,
          opacity: 0,
          duration: 0.6,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: dot,
            start: 'top 85%',
          },
        });
      });

      gsap.to('.journey-glow', {
        y: -45,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative overflow-hidden bg-[#07090f] px-5 pt-20 pb-16 text-white sm:px-8 lg:px-16"
    >
      {/* Background effects */}
      <div className="journey-glow pointer-events-none absolute left-[-120px] top-40 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="journey-glow pointer-events-none absolute bottom-20 right-[-100px] h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="journey-heading mb-16 text-center">
          <p className="mb-4 text-xs font-semibold tracking-[0.4em] text-blue-400">
            THE PATH SO FAR
          </p>

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">
            MY <span className="text-blue-500">JOURNEY.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Every experience is a step forward. Here is a look at my
            academic journey, learning experiences and future ambitions.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Curved SVG timeline */}
          <svg
            className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-full -translate-x-1/2 md:block"
            viewBox="0 0 1000 1100"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M500 0 C500 100 270 100 270 230 S730 350 730 480 S270 600 270 730 S730 850 730 980 L730 1100"
              stroke="#1d4ed8"
              strokeWidth="3"
              strokeOpacity="0.18"
            />

            <path
              ref={pathRef}
              d="M500 0 C500 100 270 100 270 230 S730 350 730 480 S270 600 270 730 S730 850 730 980 L730 1100"
              stroke="url(#journeyGradient)"
              strokeWidth="3"
              strokeLinecap="round"
            />

            <defs>
              <linearGradient
                id="journeyGradient"
                x1="0"
                y1="0"
                x2="1000"
                y2="1100"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2563eb" />
                <stop offset="0.5" stopColor="#22d3ee" />
                <stop offset="1" stopColor="#2563eb" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mobile timeline line */}
          <div className="absolute bottom-0 left-[15px] top-0 w-px bg-gradient-to-b from-blue-500 via-cyan-400 to-transparent md:hidden" />

          <div className="relative space-y-12 md:space-y-16">
            {journey.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className={`relative grid items-center md:grid-cols-[1fr_100px_1fr] ${
                    item.side === 'left'
                      ? 'md:text-right'
                      : 'md:text-left'
                  }`}
                >
                  {/* Timeline marker */}
                  <div
                    className={`journey-dot absolute left-[15px] top-8 z-20 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-blue-400/60 bg-[#0b1428] text-blue-300 shadow-[0_0_25px_rgba(37,99,235,0.35)] md:static md:col-start-2 md:row-start-1 md:mx-auto md:translate-x-0 ${
                      item.side === 'left'
                        ? 'md:col-start-2'
                        : 'md:col-start-2'
                    }`}
                  >
                    <Icon size={19} />
                  </div>

                  {/* Journey card */}
                  <div
                    data-side={item.side}
                    className={`journey-card ml-14 rounded-2xl border border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-blue-500/[0.06] hover:shadow-[0_15px_50px_rgba(37,99,235,0.12)] md:ml-0 md:p-8 ${
                      item.side === 'left'
                        ? 'md:col-start-1 md:row-start-1'
                        : 'md:col-start-3 md:row-start-1'
                    }`}
                  >
                    <div
                      className={`mb-5 flex items-center justify-between ${
                        item.side === 'left'
                          ? 'md:flex-row-reverse'
                          : ''
                      }`}
                    >
                      <span className="text-xs font-bold tracking-[0.2em] text-blue-400">
                        {item.date}
                      </span>

                      <span className="text-sm font-semibold text-white/20">
                        {item.number}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm font-medium text-cyan-400">
                      {item.subtitle}
                    </p>

                    <p className="mt-5 text-sm leading-7 text-gray-400">
                      {item.description}
                    </p>

                    <div
                      className={`mt-6 flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-400 ${
                        item.side === 'left'
                          ? 'md:justify-end'
                          : ''
                      }`}
                    >
                      CONTINUING FORWARD
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Closing statement */}
        <div className="mt-16 text-center">
          <p className="text-sm tracking-[0.25em] text-gray-500">
            THE JOURNEY CONTINUES
          </p>

          <h3 className="mt-4 text-2xl font-semibold sm:text-4xl">
            Learning. Growing. <span className="text-blue-400">Evolving.</span>
          </h3>
        </div>
      </div>
    </section>
  );
}
