
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { HERO } from '../data/portfolioData';

const ROTATING_ROLES = [
  'Aspiring Business Analyst',
  'Interested in Human Resources',
  'Data & Marketing Enthusiast',
];

const contourPaths = [
  'M-100 170 C100 20 240 260 430 120 S760 30 940 160 S1240 300 1540 100',
  'M-100 200 C100 50 250 290 440 150 S770 60 950 190 S1250 330 1540 130',
  'M-100 230 C110 80 260 320 450 180 S780 90 960 220 S1260 360 1540 160',
  'M-100 260 C120 110 270 350 460 210 S790 120 970 250 S1270 390 1540 190',
  'M-100 290 C130 140 280 380 470 240 S800 150 980 280 S1280 420 1540 220',
  'M-100 320 C140 170 290 410 480 270 S810 180 990 310 S1290 450 1540 250',
  'M-100 350 C150 200 300 440 490 300 S820 210 1000 340 S1300 480 1540 280',
  'M-100 380 C160 230 310 470 500 330 S830 240 1010 370 S1310 510 1540 310',
  'M-100 410 C170 260 320 500 510 360 S840 270 1020 400 S1320 540 1540 340',
  'M-100 440 C180 290 330 530 520 390 S850 300 1030 430 S1330 570 1540 370',
  'M-100 470 C190 320 340 560 530 420 S860 330 1040 460 S1340 600 1540 400',
  'M-100 500 C200 350 350 590 540 450 S870 360 1050 490 S1350 630 1540 430',
  'M-100 530 C210 380 360 620 550 480 S880 390 1060 520 S1360 660 1540 460',
  'M-100 560 C220 410 370 650 560 510 S890 420 1070 550 S1370 690 1540 490',
  'M-100 590 C230 440 380 680 570 540 S900 450 1080 580 S1380 720 1540 520',
  'M-100 620 C240 470 390 710 580 570 S910 480 1090 610 S1390 750 1540 550',
  'M-100 650 C250 500 400 740 590 600 S920 510 1100 640 S1400 780 1540 580',
  'M-100 680 C260 530 410 770 600 630 S930 540 1110 670 S1410 810 1540 610',
  'M-100 710 C270 560 420 800 610 660 S940 570 1120 700 S1420 840 1540 640',
  'M-100 740 C280 590 430 830 620 690 S950 600 1130 730 S1430 870 1540 670',
];

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Rotate professional roles
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reducedMotion) return;

    const interval = window.setInterval(() => {
      setRoleIndex((previous) =>
        (previous + 1) % ROTATING_ROLES.length
      );
    }, 2800);

    return () => window.clearInterval(interval);
  }, []);

  // Entrance and topographic animations
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const context = gsap.context(() => {
      if (reducedMotion) return;

      const timeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      timeline
        .fromTo(
          '.hero-content',
          { opacity: 0, x: -35 },
          { opacity: 1, x: 0, duration: 1 }
        )
        .fromTo(
          '.hero-kicker',
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.6'
        )
        .fromTo(
          '.hero-heading',
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.3'
        )
        .fromTo(
          '.hero-details',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.15 },
          '-=0.4'
        );

      // Animate contour lines
      gsap.to('.terrain-line', {
        strokeDashoffset: -180,
        duration: 18,
        repeat: -1,
        ease: 'none',
        stagger: {
          each: 0.12,
          from: 'random',
        },
      });

      // Gentle terrain movement
      gsap.to('.terrain-group', {
        x: 18,
        y: -12,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Red tracking points
      gsap.to('.terrain-point', {
        opacity: 0.25,
        scale: 1.8,
        transformOrigin: 'center',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        stagger: 0.6,
        ease: 'sine.inOut',
      });

      // Background atmospheric glow
      gsap.to('.hero-background-glow', {
        opacity: 0.65,
        scale: 1.15,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Red scanning beam
      gsap.to('.terrain-scan', {
        x: 1200,
        opacity: 0,
        duration: 7,
        repeat: -1,
        repeatDelay: 3,
        ease: 'power1.inOut',
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[calc(100vh-5.5rem)] items-center overflow-hidden bg-[#08090d] lg:min-h-screen"
    >
      {/* Original full-screen portrait background */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url("${HERO.image}")`,
          backgroundPosition: 'center center',
        }}
        role="img"
        aria-label={HERO.imageAlt}
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#08090d]/95 via-[#100407]/85 via-45% to-[#100407]/30" />
      <div className="absolute inset-0 z-[1] bg-black/15" />

      {/* Atmospheric red glow */}
      <div className="hero-background-glow pointer-events-none absolute -left-40 top-1/4 z-[2] h-[450px] w-[450px] rounded-full bg-red-700/25 opacity-40 blur-[130px]" />

      {/* Topographic terrain effect */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id="terrainGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.4" />
            </linearGradient>

            <radialGradient id="terrainRedGlow">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g className="terrain-group">
            {contourPaths.map((path, index) => (
              <path
                key={index}
                className="terrain-line"
                d={path}
                stroke="url(#terrainGradient)"
                strokeWidth={index % 4 === 0 ? 1.3 : 0.8}
                strokeDasharray="8 12"
                opacity={index % 3 === 0 ? 0.42 : 0.2}
              />
            ))}

            {/* Red contour curves */}
            <path
              className="terrain-line"
              d="M-50 570 C200 280 440 280 670 450 S1100 650 1490 250"
              stroke="#ef4444"
              strokeWidth="1.2"
              strokeDasharray="10 14"
              opacity="0.65"
            />

            <path
              className="terrain-line"
              d="M-50 700 C250 400 450 380 700 540 S1100 750 1490 400"
              stroke="#ef4444"
              strokeWidth="0.9"
              strokeDasharray="8 16"
              opacity="0.45"
            />

            {/* Terrain tracking points */}
            {[
              { x: 240, y: 190 },
              { x: 650, y: 320 },
              { x: 1150, y: 160 },
              { x: 900, y: 620 },
              { x: 350, y: 720 },
            ].map((point, index) => (
              <g key={index}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="28"
                  fill="url(#terrainRedGlow)"
                />
                <circle
                  className="terrain-point"
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="#ff4545"
                />
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="9"
                  stroke="#ef4444"
                  strokeWidth="0.8"
                  opacity="0.55"
                />
              </g>
            ))}
          </g>

          {/* Scanning light */}
          <g className="terrain-scan" opacity="0.35">
            <path
              d="M0 0 L0 900"
              stroke="#ff4545"
              strokeWidth="2"
            />
            <path
              d="M-40 0 L40 0 L40 900 L-40 900 Z"
              fill="#ef4444"
              opacity="0.12"
            />
          </g>
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] items-center px-6 py-20 sm:px-10 md:px-14 lg:px-20">
        <div className="hero-content w-full max-w-[760px]">

          <p className="hero-kicker mb-6 text-sm font-bold uppercase tracking-[0.28em] text-red-400 sm:text-base">
            MBA • HR • DIGITAL MARKETING
          </p>

          <h1 className="hero-heading whitespace-nowrap text-[clamp(2.8rem,8vw,7rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-white">
            NISHEED T<span className="text-red-500">.</span>
          </h1>

          <div className="hero-details mt-7 flex flex-wrap items-center gap-3 text-sm font-extrabold uppercase tracking-wide text-white sm:text-lg">
            <span>MBA STUDENT</span>
            <span className="text-red-500">/</span>
            <span>BUSINESS ENTHUSIAST</span>
          </div>

          <div
            className="hero-details mt-6 flex min-h-7 items-center gap-2 text-sm font-semibold text-red-400 sm:text-base"
            aria-live="polite"
          >
            <Sparkles size={17} />
            <span key={roleIndex}>
              {ROTATING_ROLES[roleIndex]}
            </span>
            <span className="animate-pulse">|</span>
          </div>

          <p className="hero-details mt-6 max-w-xl text-base leading-8 text-gray-200 sm:text-lg">
            {HERO.tagline}
          </p>

          <div className="hero-details mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full border border-red-500 bg-red-600 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-red-900/30 transition-all duration-300 hover:-translate-y-1 hover:bg-red-500 hover:shadow-red-500/40"
            >
              Explore My Work
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/30 bg-black/25 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-400 hover:bg-red-950/50"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-red-500/70 to-transparent" />
    </section>
  );
};

export default Hero;
