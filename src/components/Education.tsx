
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const education = [
  {
    year: '2022',
    number: '01',
    type: 'HIGHER SECONDARY',
    title: 'Commerce',
    institution: 'Higher Secondary Education',
    description: 'Built my foundation in commerce and business studies.',
    status: 'COMPLETED',
  },
  {
    year: '2025',
    number: '02',
    type: 'UNDERGRADUATE',
    title: 'BCA — Data Science',
    institution: 'Amrita Vishwa Vidyapeetham, Mysuru',
    description:
      'Graduated with a specialisation in Data Science, developing an interest in technology and analytical thinking.',
    status: 'COMPLETED',
  },
  {
    year: 'NOW',
    number: '03',
    type: 'POSTGRADUATE',
    title: 'Master of Business Administration',
    institution: 'Lovely Professional University',
    description:
      'Currently pursuing an MBA, with interests in Human Resource Management and Digital Marketing.',
    status: 'IN PROGRESS',
  },
];

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.edu-heading',
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.edu-heading',
            start: 'top 85%',
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.edu-entry').forEach((entry) => {
        gsap.fromTo(
          entry.querySelector('.edu-year'),
          { opacity: 0, x: -70 },
          {
            opacity: 1,
            x: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: entry,
              start: 'top 82%',
            },
          }
        );

        gsap.fromTo(
          entry.querySelector('.edu-content'),
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: entry,
              start: 'top 82%',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08090d] px-6 py-28 md:py-36"
    >
      <div className="pointer-events-none absolute right-[-180px] top-1/3 h-[450px] w-[450px] rounded-full bg-blue-600/[0.06] blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="edu-heading mb-24 md:mb-32">
          <p className="mb-6 text-xs tracking-[0.35em] text-blue-400">
            07 / EDUCATION
          </p>

          <h2 className="max-w-4xl text-5xl font-medium leading-[1.08] tracking-tight text-white md:text-7xl">
            The foundation
            <br />
            of <span className="text-gray-500">my journey.</span>
          </h2>

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-12 bg-blue-500" />
            <p className="text-sm text-gray-500">
              Learning. Growing. Evolving.
            </p>
          </div>
        </div>

        {/* Education entries */}
        <div>
          {education.map((item) => (
            <div
              key={item.number}
              className="edu-entry group grid grid-cols-1 gap-7 border-t border-white/10 py-12 md:grid-cols-[38%_1fr] md:gap-12 md:py-16"
            >
              {/* Large year */}
              <div className="edu-year relative">
                <span className="text-7xl font-semibold tracking-[-0.08em] text-white/[0.12] transition-all duration-700 group-hover:text-blue-400/70 md:text-8xl lg:text-9xl">
                  {item.year}
                </span>

                <span className="mt-3 block text-[10px] tracking-[0.3em] text-gray-600">
                  MILESTONE {item.number}
                </span>
              </div>

              {/* Details */}
              <div className="edu-content flex flex-col justify-center">
                <div className="mb-5 flex flex-wrap items-center gap-4">
                  <span className="text-[10px] tracking-[0.25em] text-blue-400">
                    {item.type}
                  </span>

                  <span className="h-px w-8 bg-white/20" />

                  <span className="text-[10px] tracking-[0.2em] text-gray-500">
                    {item.status}
                  </span>
                </div>

                <h3 className="max-w-2xl text-2xl font-medium leading-snug text-white transition-colors duration-300 group-hover:text-blue-100 md:text-4xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm font-medium text-gray-300 md:text-base">
                  {item.institution}
                </p>

                <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500">
                  {item.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs tracking-widest text-gray-600 transition-all duration-300 group-hover:gap-4 group-hover:text-blue-400">
                  EXPLORE MY JOURNEY
                  <ArrowUpRight size={15} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer line */}
        <div className="mt-10 flex items-center gap-4">
          <GraduationCap className="text-blue-400" size={22} />
          <p className="text-xs tracking-[0.2em] text-gray-600">
            ALWAYS LEARNING, ALWAYS MOVING FORWARD.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Education;
