
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import {
  ArrowUpRight,
  BarChart3,
  Linkedin,
  Github,
  Mail,
} from 'lucide-react';

const ROTATING_ROLES = [
  'Data & Marketing Enthusiast',
  'Interested in Human Resources',
  'Aspiring Business Analyst',
];

const glassButton =
  'group inline-flex items-center justify-center gap-3 rounded-full border border-white/70 bg-white/25 px-8 py-5 font-bold text-slate-900 backdrop-blur-xl shadow-lg shadow-blue-500/10 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.03] hover:border-blue-300 hover:bg-blue-600/90 hover:text-white hover:shadow-xl hover:shadow-blue-500/30 active:scale-95';

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotate professional titles
  useEffect(() => {
    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((previous) =>
        (previous + 1) % ROTATING_ROLES.length
      );
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

  // Main GSAP animations
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(
          '.hero-content, .hero-portrait, .hero-button, .hero-social',
          { opacity: 1, clearProps: 'all' }
        );
        return;
      }

      const timeline = gsap.timeline({
        defaults: {
          ease: 'power3.out',
        },
      });

      // Initial states
      gsap.set('.hero-badge', { opacity: 0, y: 25 });
      gsap.set('.hero-name-part', {
        opacity: 0,
        y: 70,
        rotateX: -35,
      });
      gsap.set('.hero-identity', { opacity: 0, y: 25 });
      gsap.set('.hero-role-container', { opacity: 0, y: 20 });
      gsap.set('.hero-tagline', { opacity: 0, y: 25 });
      gsap.set('.hero-button', {
        opacity: 0,
        y: 35,
        scale: 0.94,
      });
      gsap.set('.hero-social', {
        opacity: 0,
        y: 20,
        scale: 0.8,
      });
      gsap.set('.hero-portrait', {
        opacity: 0,
        x: 100,
        scale: 0.9,
        transformOrigin: 'center bottom',
      });

      // 1. Badge entrance
      timeline.to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
      });

      // 2. Cinematic name reveal
      timeline.to(
        '.hero-name-part',
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 1,
          stagger: 0.16,
          ease: 'power4.out',
        },
        '-=0.35'
      );

      // 3. Education and identity
      timeline.to(
        '.hero-identity',
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        '-=0.5'
      );

      // 4. Rotating role
      timeline.to(
        '.hero-role-container',
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
        },
        '-=0.4'
      );

      // 5. Tagline
      timeline.to(
        '.hero-tagline',
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
        },
        '-=0.3'
      );

      // 6. Buttons
      timeline.to(
        '.hero-button',
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
        },
        '-=0.25'
      );

      // 7. Social icons
      timeline.to(
        '.hero-social',
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
        },
        '-=0.35'
      );

      // 8. Portrait entrance
      gsap.to('.hero-portrait', {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1.6,
        delay: 0.25,
        ease: 'power3.out',
      });

      // 9. Continuous portrait floating
      gsap.to('.hero-portrait', {
        y: -10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.8,
      });

      // 10. Blue diagonal shape movement
      gsap.to('.hero-blue-shape', {
        y: -18,
        x: -8,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 11. Blue shape glow
      gsap.to('.hero-blue-shape', {
        filter: [
          'drop-shadow(0 0 8px rgba(37,99,235,0.15))',
          'drop-shadow(0 0 28px rgba(37,99,235,0.45))',
        ],
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 12. Original background glow
      gsap.to('.hero-blue-glow', {
        scale: 1.18,
        x: -25,
        y: -20,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 13. Wave animation
      gsap.to('.hero-wave', {
        y: -7,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 14. Floating background orbs
      gsap.to('.hero-orb-one', {
        x: 90,
        y: -65,
        scale: 1.35,
        opacity: 0.85,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb-two', {
        x: -75,
        y: 55,
        scale: 1.3,
        opacity: 0.85,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb-three', {
        x: 55,
        y: 65,
        scale: 0.8,
        opacity: 0.8,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orb-four', {
        x: -60,
        y: -70,
        scale: 1.25,
        opacity: 0.8,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 15. Rotating energy rings
      gsap.to('.hero-orbit-one', {
        rotation: 360,
        duration: 24,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.hero-orbit-two', {
        rotation: -360,
        duration: 35,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.hero-orbit-three', {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      // 16. Orbit ring breathing effect
      gsap.to('.hero-orbit-one', {
        scale: 1.12,
        opacity: 0.85,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to('.hero-orbit-two', {
        scale: 0.92,
        opacity: 0.65,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 17. Glowing points around the rings
      gsap.to('.hero-orbit-dot-one', {
        rotation: 360,
        duration: 12,
        repeat: -1,
        ease: 'none',
      });

      gsap.to('.hero-orbit-dot-two', {
        rotation: -360,
        duration: 16,
        repeat: -1,
        ease: 'none',
      });

      // 18. Floating particles
      gsap.utils.toArray<HTMLElement>('.hero-particle').forEach(
        (particle, index) => {
          gsap.to(particle, {
            x: index % 2 === 0 ? 45 : -45,
            y: index % 2 === 0 ? -110 : 110,
            scale: index % 3 === 0 ? 1.7 : 1.3,
            opacity: 0.95,
            duration: 3.5 + (index % 5),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.25,
          });
        }
      );

      // 19. Moving light streaks
      gsap.to('.hero-light-streak-one', {
        x: 320,
        opacity: 0.85,
        duration: 5,
        repeat: -1,
        repeatDelay: 1,
        ease: 'power1.inOut',
      });

      gsap.to('.hero-light-streak-two', {
        x: -260,
        opacity: 0.8,
        duration: 6,
        repeat: -1,
        repeatDelay: 1,
        ease: 'power1.inOut',
      });

      // 20. Wide moving light beam
      gsap.to('.hero-beam', {
        x: 500,
        rotation: 12,
        opacity: 0.7,
        duration: 7,
        repeat: -1,
        repeatDelay: 1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 21. Animated gradient
      gsap.to('.hero-gradient-motion', {
        backgroundPosition: '100% 100%',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 22. Moving grid
      gsap.to('.hero-grid', {
        backgroundPosition: '80px 80px',
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: 'none',
      });

      // 23. Pulsing sparkle stars
      gsap.utils.toArray<HTMLElement>('.hero-sparkle').forEach(
        (sparkle, index) => {
          gsap.to(sparkle, {
            scale: index % 2 === 0 ? 1.8 : 0.65,
            opacity: index % 2 === 0 ? 1 : 0.25,
            rotation: 180,
            duration: 2 + (index % 3),
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: index * 0.2,
          });
        }
      );

      // 24. Rotating decorative light
      gsap.to('.hero-light-ring', {
        rotation: 360,
        duration: 45,
        repeat: -1,
        ease: 'none',
      });

    }, section);

    return () => ctx.revert();
  }, []);

  // Animate rotating title
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) return;

    const element = section.querySelector('.hero-role');

    if (!element) return;

    gsap.fromTo(
      element,
      { opacity: 0, y: 12, filter: 'blur(5px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 0.55,
        ease: 'power3.out',
      }
    );
  }, [roleIndex]);

  // Mouse interaction and parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduced) return;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = section.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to('.hero-blue-glow', {
        x: x * 25,
        y: y * 20,
        duration: 1.4,
        overwrite: 'auto',
      });

      gsap.to('.hero-orb-one', {
        x: x * 50,
        y: y * 35,
        duration: 1.6,
        overwrite: 'auto',
      });

      gsap.to('.hero-orb-two', {
        x: x * -35,
        y: y * -25,
        duration: 1.8,
        overwrite: 'auto',
      });

      gsap.to('.hero-portrait', {
        x: x * -8,
        duration: 1.2,
        overwrite: 'auto',
      });
    };

    section.addEventListener('mousemove', handleMouseMove);

    return () => {
      section.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-white lg:min-h-screen"
    >
      {/* Animated gradient background */}
      <div
        className="hero-gradient-motion pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-white via-blue-50 to-blue-100/80"
        style={{ backgroundSize: '200% 200%' }}
      />

      {/* Futuristic moving grid */}
      <div
        className="hero-grid pointer-events-none absolute inset-0 z-[1] opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(37,99,235,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.22) 1px, transparent 1px)',
          backgroundSize: '55px 55px',
          maskImage:
            'radial-gradient(ellipse at center, black 10%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, black 10%, transparent 75%)',
        }}
      />

      {/* Large floating light orbs */}
      <div className="hero-orb-one pointer-events-none absolute left-[32%] top-[10%] z-[2] h-80 w-80 rounded-full bg-blue-400/45 blur-[95px]" />

      <div className="hero-orb-two pointer-events-none absolute bottom-[8%] right-[5%] z-[2] h-[380px] w-[380px] rounded-full bg-cyan-400/40 blur-[110px]" />

      <div className="hero-orb-three pointer-events-none absolute left-[5%] bottom-[18%] z-[2] h-72 w-72 rounded-full bg-indigo-400/35 blur-[100px]" />

      <div className="hero-orb-four pointer-events-none absolute right-[30%] top-[40%] z-[2] h-64 w-64 rounded-full bg-sky-300/35 blur-[90px]" />

      {/* Rotating energy rings */}
      <div className="hero-orbit-one pointer-events-none absolute right-[10%] top-[12%] z-[3] h-[330px] w-[330px] rounded-full border-2 border-blue-400/35 shadow-[0_0_30px_rgba(59,130,246,0.12)]" />

      <div className="hero-orbit-two pointer-events-none absolute right-[6%] top-[7%] z-[3] h-[430px] w-[430px] rounded-full border border-cyan-400/30" />

      <div className="hero-orbit-three pointer-events-none absolute left-[18%] bottom-[8%] z-[3] h-[260px] w-[260px] rounded-full border border-indigo-400/30" />

      {/* Orbiting points */}
      <div className="hero-orbit-dot-one pointer-events-none absolute right-[10%] top-[12%] z-[4] h-[330px] w-[330px] rounded-full border border-transparent">
        <span className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_25px_8px_rgba(59,130,246,0.55)]" />
      </div>

      <div className="hero-orbit-dot-two pointer-events-none absolute right-[6%] top-[7%] z-[4] h-[430px] w-[430px] rounded-full border border-transparent">
        <span className="absolute right-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-cyan-500 shadow-[0_0_22px_7px_rgba(34,211,238,0.55)]" />
      </div>

      {/* Extra rotating decorative ring */}
      <div className="hero-light-ring pointer-events-none absolute left-[38%] top-[25%] z-[2] h-44 w-44 rounded-full border border-dashed border-blue-400/25" />

      {/* Main blue glow */}
      <div className="hero-blue-glow pointer-events-none absolute right-[-8%] top-[28%] z-[3] h-[75%] w-[70%] rounded-[45%] bg-blue-100/80 blur-2xl" />

      {/* Moving light streaks */}
      <div className="hero-light-streak-one pointer-events-none absolute left-[-15%] top-[25%] z-[4] h-[3px] w-[35%] rotate-[-25deg] bg-gradient-to-r from-transparent via-blue-500/80 to-transparent opacity-50 blur-[1px]" />

      <div className="hero-light-streak-two pointer-events-none absolute right-[-10%] top-[65%] z-[4] h-[3px] w-[30%] rotate-[-25deg] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent opacity-50 blur-[1px]" />

      {/* Wide moving light beam */}
      <div className="hero-beam pointer-events-none absolute left-[-25%] top-[-10%] z-[4] h-[120%] w-[18%] rotate-[-18deg] bg-gradient-to-r from-transparent via-white/65 to-transparent blur-2xl" />

      {/* Glowing particles */}
      <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
        <span className="hero-particle absolute left-[8%] top-[20%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_22px_7px_rgba(59,130,246,0.55)]" />
        <span className="hero-particle absolute left-[18%] top-[45%] h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_24px_7px_rgba(34,211,238,0.55)]" />
        <span className="hero-particle absolute left-[28%] top-[70%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_22px_7px_rgba(59,130,246,0.5)]" />
        <span className="hero-particle absolute left-[40%] top-[18%] h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_22px_7px_rgba(99,102,241,0.5)]" />
        <span className="hero-particle absolute left-[50%] top-[80%] h-3 w-3 rounded-full bg-cyan-500 shadow-[0_0_24px_7px_rgba(34,211,238,0.5)]" />
        <span className="hero-particle absolute left-[60%] top-[25%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_22px_7px_rgba(59,130,246,0.5)]" />
        <span className="hero-particle absolute left-[70%] top-[60%] h-3 w-3 rounded-full bg-indigo-500 shadow-[0_0_24px_7px_rgba(99,102,241,0.5)]" />
        <span className="hero-particle absolute right-[8%] top-[22%] h-2 w-2 rounded-full bg-cyan-500 shadow-[0_0_22px_7px_rgba(34,211,238,0.5)]" />
        <span className="hero-particle absolute right-[15%] bottom-[25%] h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_24px_7px_rgba(59,130,246,0.5)]" />
        <span className="hero-particle absolute right-[35%] top-[48%] h-2 w-2 rounded-full bg-sky-500 shadow-[0_0_20px_6px_rgba(56,189,248,0.5)]" />
        <span className="hero-particle absolute left-[35%] bottom-[15%] h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_20px_6px_rgba(99,102,241,0.5)]" />
        <span className="hero-particle absolute right-[25%] top-[12%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_20px_6px_rgba(59,130,246,0.5)]" />
      </div>

      {/* Sparkle stars */}
      <div className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
        <span className="hero-sparkle absolute left-[15%] top-[30%] text-blue-500 text-2xl">✦</span>
        <span className="hero-sparkle absolute left-[42%] top-[42%] text-cyan-500 text-xl">✧</span>
        <span className="hero-sparkle absolute right-[15%] top-[35%] text-blue-500 text-2xl">✦</span>
        <span className="hero-sparkle absolute right-[32%] bottom-[25%] text-indigo-500 text-xl">✧</span>
        <span className="hero-sparkle absolute left-[25%] bottom-[25%] text-blue-500 text-xl">✦</span>
        <span className="hero-sparkle absolute right-[45%] top-[15%] text-cyan-500 text-xl">✧</span>
      </div>

      {/* Large diagonal blue shape */}
      <svg
        className="pointer-events-none absolute right-0 top-[8%] z-[6] h-[88%] w-[67%]"
        viewBox="0 0 900 850"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M300 850 L0 850 L220 480 Q280 360 410 290 L850 0 L900 0 L900 850 Z"
          fill="#60A5FA"
          opacity="0.2"
        />

        <path
          className="hero-blue-shape"
          d="M410 850 L110 850 L310 500 Q370 390 500 315 L900 45 L900 850 Z"
          fill="#0866E9"
        />
      </svg>

      {/* Portrait */}
      <div className="pointer-events-none absolute bottom-0 right-[-2%] z-[7] flex h-[94%] w-[59%] items-end justify-end">
        <img
          src="/assets/media/nisheed-cutout.png"
          alt="Nisheed T"
          className="hero-portrait h-full w-full object-contain object-bottom"
        />
      </div>

      {/* Left-side white gradient */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[8] w-[58%] bg-gradient-to-r from-white via-white/95 to-transparent" />

      {/* Main content */}
      <div className="relative z-[9] mx-auto flex w-full max-w-[1500px] items-center px-6 py-20 sm:px-10 md:px-14 lg:px-20">
        <div className="hero-content w-full max-w-[700px]">

          {/* MBA badge */}
          <div className="hero-badge mb-8 inline-flex items-center rounded-full border border-blue-200/70 bg-blue-100/60 px-6 py-3 text-sm font-bold text-blue-700 shadow-md shadow-blue-500/5 backdrop-blur-xl sm:text-base">
            MBA&nbsp; • &nbsp;HR&nbsp; • &nbsp;Digital Marketing
          </div>

          {/* Name */}
          <h1 className="flex flex-wrap items-center gap-x-3 whitespace-nowrap text-[clamp(2.8rem,7.5vw,7rem)] font-extrabold leading-none tracking-[-0.055em] text-slate-950">
            <span className="hero-name-part inline-block">
              NISHEED
            </span>
            <span className="hero-name-part inline-block text-blue-600">
              T.
            </span>
          </h1>

          {/* Education and identity */}
          <div className="hero-identity mt-7 flex flex-wrap items-center gap-5 text-base font-extrabold text-slate-900 sm:text-xl">
            <span>MBA Student</span>
            <span className="text-blue-500">|</span>
            <span>Business Enthusiast</span>
          </div>

          {/* Rotating role */}
          <div
            className="hero-role-container mt-7 flex min-h-7 items-center gap-3 font-bold text-blue-600 sm:text-lg"
            aria-live="polite"
          >
            <BarChart3 size={24} />
            <span key={roleIndex} className="hero-role">
              {ROTATING_ROLES[roleIndex]}
            </span>
            <span className="animate-pulse">|</span>
          </div>

          {/* Tagline */}
          <p className="hero-tagline mt-6 max-w-xl text-base leading-relaxed text-slate-700 sm:text-xl">
            Connecting People, Creativity and Data to Create Business Impact.
          </p>

          {/* Glass buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <a
              href="#projects"
              className={`${glassButton} hero-button border-blue-300/70 bg-blue-500/15`}
            >
              Explore My Work
              <ArrowUpRight
                size={21}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <a
              href="#contact"
              className={`${glassButton} hero-button`}
            >
              Get in Touch
              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Glass social buttons */}
          <div className="mt-9 flex gap-5">
            <a
              href="https://www.linkedin.com/in/nisheed-t-928070333/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hero-social rounded-2xl border border-white/80 bg-white/30 p-4 text-slate-900 shadow-lg shadow-blue-500/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-xl hover:shadow-blue-500/30"
            >
              <Linkedin size={23} />
            </a>

            <a
              href="https://github.com/nisheed124"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hero-social rounded-2xl border border-white/80 bg-white/30 p-4 text-slate-900 shadow-lg shadow-blue-500/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-xl hover:shadow-blue-500/30"
            >
              <Github size={23} />
            </a>

            <a
              href="mailto:nisheed124@gmail.com"
              aria-label="Email"
              className="hero-social rounded-2xl border border-white/80 bg-white/30 p-4 text-slate-900 shadow-lg shadow-blue-500/10 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:border-blue-300 hover:bg-blue-600 hover:text-white hover:shadow-xl hover:shadow-blue-500/30"
            >
              <Mail size={23} />
            </a>
          </div>
        </div>
      </div>

      {/* Animated curved wave */}
      <svg
        className="hero-wave pointer-events-none absolute bottom-0 left-0 z-[10] w-full"
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 65 C180 175 270 155 440 90 C600 28 690 100 850 140 C1050 195 1230 65 1440 55 L1440 190 L0 190 Z"
          fill="#BFDBFE"
        />
        <path
          d="M0 105 C200 195 300 165 470 115 C650 60 730 140 900 155 C1100 175 1280 95 1440 85 L1440 190 L0 190 Z"
          fill="#DBEAFE"
        />
      </svg>

      {/* Fade into next dark Stats section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[11] h-32 w-full bg-gradient-to-b from-transparent via-[#08090d]/70 to-[#08090d] md:h-48"
        aria-hidden="true"
      />
    </section>
  );
};

export default Hero;
