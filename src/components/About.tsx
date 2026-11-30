
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE, ABOUT } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 1, suffix: '', label: 'Degree completed' },
  { value: 6, suffix: '+', label: 'Technical skills' },
  { value: 3, suffix: '', label: 'Projects & activities' },
];

const icons = ['✦', '⌘', '◈', '◎', '↗', '✧'];

export const About: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const counterRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const portrait = portraitRef.current;

    if (!section || !stage || !portrait) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches;

      // Heading entrance
      gsap.from('.about-kicker', {
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 85%',
        },
      });

      gsap.from('.about-title-word', {
        yPercent: 120,
        rotateX: -35,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 80%',
        },
      });

      // Cinematic pinned stage on desktop
      if (desktop) {
        const cinematic = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: 'top top',
            end: '+=1150',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        cinematic
          .fromTo(
            '.about-portrait-frame',
            {
              scale: 0.68,
              rotationY: -18,
              y: 70,
              borderRadius: '35px',
            },
            {
              scale: 1,
              rotationY: 0,
              y: 0,
              borderRadius: '18px',
              ease: 'none',
            },
            0
          )
          .fromTo(
            '.about-cinematic-heading',
            {
              y: 80,
              opacity: 0,
              filter: 'blur(12px)',
            },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              ease: 'none',
            },
            0.12
          )
          .fromTo(
            '.about-cinematic-description',
            {
              y: 65,
              opacity: 0,
              filter: 'blur(8px)',
            },
            {
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
              ease: 'none',
            },
            0.28
          )
          .fromTo(
            '.about-light-sweep',
            {
              xPercent: -160,
              opacity: 0,
            },
            {
              xPercent: 160,
              opacity: 1,
              ease: 'none',
            },
            0.18
          )
          .fromTo(
            '.about-cinematic-card',
            {
              x: 100,
              opacity: 0,
              rotate: 7,
            },
            {
              x: 0,
              opacity: 1,
              rotate: 0,
              stagger: 0.12,
              ease: 'none',
            },
            0.38
          )
          .fromTo(
            '.about-cinematic-bottom',
            {
              y: 45,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              ease: 'none',
            },
            0.58
          );
      } else {
        // Mobile and tablet: no pinned scroll stage
        gsap.from('.about-portrait-frame', {
          y: 50,
          scale: 0.88,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 80%',
          },
        });

        gsap.from('.about-cinematic-card', {
          x: 35,
          opacity: 0,
          stagger: 0.15,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 70%',
          },
        });

        gsap.from('.about-cinematic-heading, .about-cinematic-description', {
          y: 35,
          opacity: 0,
          stagger: 0.2,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stage,
            start: 'top 65%',
          },
        });
      }

      // Background animation
      gsap.to('.about-orbit-one', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.about-orbit-two', {
        rotation: -360,
        duration: 38,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.about-light-one', {
        x: 100,
        y: -60,
        scale: 1.2,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.about-light-two', {
        x: -90,
        y: 60,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.about-background-text', {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });

      // Statistics count-up
      counterRefs.current.forEach((counter, index) => {
        if (!counter) return;

        const value = { number: 0 };

        gsap.to(value, {
          number: stats[index].value,
          duration: 1.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            if (counter) {
              counter.textContent = Math.round(value.number).toString();
            }
          },
        });
      });

      // Stats and skill cards
      gsap.from(statsRef.current?.children || [], {
        y: 35,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(skillsRef.current?.children || [], {
        y: 30,
        scale: 0.9,
        opacity: 0,
        stagger: 0.09,
        duration: 0.65,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: skillsRef.current,
          start: 'top 85%',
        },
      });

      // Recalculate scroll positions after layout
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  // 3D portrait interaction
  useEffect(() => {
    const element = portraitRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (reducedMotion || coarsePointer) return;

    const rotateX = gsap.quickTo(element, 'rotationX', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const rotateY = gsap.quickTo(element, 'rotationY', {
      duration: 0.5,
      ease: 'power3.out',
    });

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      rotateY(x * 10);
      rotateX(-y * 10);
    };

    const reset = () => {
      rotateX(0);
      rotateY(0);
    };

    element.addEventListener('pointermove', handleMove);
    element.addEventListener('pointerleave', reset);

    return () => {
      element.removeEventListener('pointermove', handleMove);
      element.removeEventListener('pointerleave', reset);
      gsap.killTweensOf(element);
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative isolate overflow-hidden border-t border-white/10 bg-[#060912] text-white"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="about-light-one absolute -left-48 top-20 h-[550px] w-[550px] rounded-full bg-blue-600/20 blur-[150px]" />
        <div className="about-light-two absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-500/15 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        <div className="about-background-text absolute left-0 top-[35%] whitespace-nowrap text-[18vw] font-black uppercase tracking-tighter text-white/[0.025]">
          CREATIVE • ANALYTICAL • AMBITIOUS •
        </div>
      </div>

      {/* Heading */}
      <div
        ref={titleRef}
        className="relative z-10 mx-auto max-w-7xl px-6 pb-12 pt-28 md:px-12 md:pb-16 md:pt-36"
      >
        <div className="about-kicker mb-7 flex items-center gap-4">
          <span className="h-px w-12 bg-blue-500" />
          <span className="text-xs font-bold uppercase tracking-[0.35em] text-blue-400">
            Discover my story
          </span>
          <span className="text-xs text-gray-600">01 / ABOUT</span>
        </div>

        <div className="overflow-hidden">
          <h2 className="about-title-word origin-bottom text-6xl font-black uppercase leading-[0.9] tracking-[-0.07em] sm:text-8xl md:text-[130px]">
            ABOUT
          </h2>
        </div>

        <div className="overflow-hidden">
          <h2 className="about-title-word origin-bottom text-6xl font-black uppercase leading-[0.9] tracking-[-0.07em] sm:text-8xl md:text-[130px]">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent">
              MYSELF.
            </span>
          </h2>
        </div>

        <p className="mt-8 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
          Connecting people, creativity and data to create meaningful business impact.
        </p>
      </div>

      {/* Cinematic pinned stage */}
      <div
        ref={stageRef}
        className="relative z-10 flex min-h-[100svh] items-center overflow-hidden px-6 py-20 md:px-12 lg:min-h-[100svh] lg:py-0"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-16">

          {/* Portrait */}
          <div className="relative mx-auto flex w-full max-w-[440px] justify-center lg:col-span-5">
            <div className="relative aspect-[4/5] w-[78%] max-w-[350px]">

              <div className="about-orbit-one pointer-events-none absolute -inset-12 rounded-[45%] border border-blue-400/30">
                <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-blue-400 shadow-[0_0_25px_#3b82f6]" />
              </div>

              <div className="about-orbit-two pointer-events-none absolute -inset-[65px] rounded-full border border-dashed border-cyan-400/20">
                <span className="absolute bottom-10 right-8 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_20px_#67e8f9]" />
              </div>

              <div
                ref={portraitRef}
                className="about-portrait-frame absolute inset-0 z-10"
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1200px',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[18px] border border-blue-400/40 bg-[#111827] shadow-[0_25px_100px_rgba(0,50,150,0.35)]">
                  <img
                    src={ABOUT.portrait}
                    alt={ABOUT.portraitAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />

                  <div className="about-light-sweep pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-blue-300/50 to-transparent blur-xl" />

                  <div className="absolute bottom-0 left-0 z-30 w-full p-6 md:p-8">
                    <span className="mb-3 block text-[10px] font-bold uppercase tracking-[0.3em] text-blue-300">
                      PROFILE / 2026
                    </span>
                    <h3 className="text-3xl font-black uppercase tracking-tight text-white md:text-4xl">
                      {SITE.name}
                    </h3>
                    <p className="mt-2 text-sm text-gray-300">
                      {ABOUT.portraitCaption}
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating information cards */}
              <div className="about-cinematic-card about-float-one absolute -left-16 top-12 z-30 hidden min-w-[190px] rounded-xl border border-blue-400/30 bg-[#101827]/95 p-4 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:block">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 text-xl text-blue-300">
                  ✦
                </span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  Education
                </p>
                <p className="mt-1 text-sm font-bold text-white">MBA Student</p>
                <p className="mt-1 text-[10px] text-gray-400">
                  Lovely Professional University
                </p>
              </div>

              <div className="about-cinematic-card about-float-two absolute -right-16 bottom-20 z-30 hidden min-w-[180px] rounded-xl border border-cyan-400/25 bg-[#101827]/95 p-4 shadow-2xl shadow-blue-950/40 backdrop-blur-xl sm:block">
                <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-xl text-cyan-300">
                  ◈
                </span>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">
                  Academic background
                </p>
                <p className="mt-1 text-sm font-bold text-white">Data Science</p>
                <p className="mt-1 text-[10px] text-gray-400">
                  BCA Graduate · 2025
                </p>
              </div>
            </div>
          </div>

          {/* Biography */}
          <div className="lg:col-span-7">
            <div className="about-cinematic-heading mb-6 flex items-center gap-3">
              <span className="h-px w-9 bg-blue-500" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">
                My Background
              </span>
            </div>

            <h3 className="about-cinematic-heading mb-7 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
              People. Creativity.
              <span className="block text-blue-400">Data. Business.</span>
            </h3>

            <div className="about-cinematic-description max-w-2xl space-y-5">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-8 text-gray-400 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Statistics */}
            <div
              ref={statsRef}
              className="about-cinematic-bottom mt-12 grid grid-cols-3 gap-4 border-y border-white/10 py-8"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className="group">
                  <p className="text-4xl font-black tracking-tight text-white transition-colors duration-300 group-hover:text-blue-400 md:text-5xl">
                    <span
                      ref={(element) => {
                        counterRefs.current[index] = element;
                      }}
                    >
                      0
                    </span>
                    <span className="text-blue-500">{stat.suffix}</span>
                  </p>
                  <p className="mt-3 text-[10px] font-bold uppercase leading-5 tracking-wider text-gray-500 md:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="about-cinematic-bottom mt-10">
              <div className="mb-6 flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                  Tools & Technologies
                </h4>
                <span className="text-xs text-blue-400">My toolkit ↗</span>
              </div>

              <div ref={skillsRef} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ABOUT.technologies.map((skill, index) => (
                  <div
                    key={skill}
                    className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-blue-500/[0.08] hover:shadow-[0_15px_40px_rgba(37,99,235,.12)]"
                  >
                    <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-blue-500/10 blur-2xl transition-all duration-500 group-hover:bg-blue-400/30" />
                    <span className="relative mb-4 block text-2xl text-blue-300 transition-transform duration-300 group-hover:scale-125">
                      {icons[index % icons.length]}
                    </span>
                    <span className="relative text-xs font-semibold text-gray-300 transition-colors group-hover:text-white md:text-sm">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="about-cinematic-bottom mt-9">
              <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-gray-400">
                Areas of Interest
              </h4>

              <div className="flex flex-wrap gap-3">
                {ABOUT.focus.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-blue-400/25 bg-blue-500/[0.06] px-4 py-2 text-xs font-medium text-blue-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/70 hover:bg-blue-500/20"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom transition */}
      <div className="relative z-10 mx-auto flex max-w-7xl items-center gap-5 px-6 pb-20 md:px-12">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-gray-600">
          More about my journey
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      </div>
    </section>
  );
};
