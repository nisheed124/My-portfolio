
import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

const NAV_ITEMS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'My Journey', id: 'journey' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Detect scroll position and active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      let currentSection = 'home';

      NAV_ITEMS.forEach((item) => {
        const section = document.getElementById(item.id);

        if (section && section.getBoundingClientRect().top <= 150) {
          currentSection = item.id;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show navbar on user interaction, then hide after inactivity
  useEffect(() => {
    const showAndResetTimer = () => {
      setShowNavbar(true);

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }

      hideTimer.current = setTimeout(() => {
        setShowNavbar(false);
      }, 3000);
    };

    window.addEventListener('mousemove', showAndResetTimer);
    window.addEventListener('touchstart', showAndResetTimer, {
      passive: true,
    });
    window.addEventListener('keydown', showAndResetTimer);

    return () => {
      window.removeEventListener('mousemove', showAndResetTimer);
      window.removeEventListener('touchstart', showAndResetTimer);
      window.removeEventListener('keydown', showAndResetTimer);

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
    };
  }, []);

  // Keep navbar visible while mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      setShowNavbar(true);

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }
    }
  }, [menuOpen]);

  // Navbar entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.navbar-content',
        { y: -12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power2.out',
        }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!mobileMenuRef.current || !menuOpen) return;

    gsap.fromTo(
      mobileMenuRef.current,
      { height: 0, opacity: 0 },
      {
        height: 'auto',
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out',
      }
    );
  }, [menuOpen]);

  // Smooth navigation
  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMenuOpen(false);
    setShowNavbar(true);

    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
    }

    const section = document.getElementById(id);

    if (section) {
      window.history.replaceState(null, '', `#${id}`);

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }

    hideTimer.current = setTimeout(() => {
      setShowNavbar(false);
    }, 3000);
  };

  return (
    <nav
      ref={navRef}
      className={`fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4 transition-all duration-500 ${
        showNavbar
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`navbar-content mx-auto max-w-[1550px] rounded-full border backdrop-blur-2xl transition-all duration-500 ${
          scrolled
            ? 'border-white/10 bg-[#08090d]/90 shadow-lg shadow-black/20'
            : 'border-white/70 bg-white/85 shadow-[0_5px_25px_rgba(30,64,175,0.10)]'
        }`}
      >
        <div className="flex items-center justify-between px-5 py-3 sm:px-8 lg:px-10">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={`text-3xl font-extrabold tracking-tight transition-colors duration-500 ${
              scrolled ? 'text-white' : 'text-slate-950'
            }`}
          >
            NT<span className="text-blue-500">.</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`group relative whitespace-nowrap py-2 text-sm font-semibold transition-colors duration-500 xl:text-base ${
                    active
                      ? 'text-blue-500'
                      : scrolled
                        ? 'text-gray-300 hover:text-white'
                        : 'text-slate-800 hover:text-blue-600'
                  }`}
                >
                  {item.label}

                  <span
                    className={`absolute -bottom-1 left-0 h-[3px] rounded-full bg-blue-500 transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Right-side buttons */}
          <div className="hidden items-center gap-3 xl:flex">

            {/* View CV */}
            <a
              href="/assets/NISHEED-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-blue-500 px-6 py-3 text-sm font-bold text-blue-500 transition-all duration-300 hover:bg-blue-600 hover:text-white"
            >
              View CV ↗
            </a>

            {/* Let's Talk */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-700"
            >
              Let's Talk <span>↗</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`rounded-xl border p-2.5 transition-colors lg:hidden ${
              scrolled
                ? 'border-white/20 bg-white/5 text-white'
                : 'border-blue-100 bg-white text-slate-900'
            }`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile navigation */}
        {menuOpen && (
          <div
            ref={mobileMenuRef}
            className={`overflow-hidden rounded-b-3xl border-t px-6 py-4 backdrop-blur-xl lg:hidden ${
              scrolled
                ? 'border-white/10 bg-[#08090d]/95'
                : 'border-blue-100 bg-white/95'
            }`}
          >
            <div className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`border-b py-3 text-sm font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'border-white/10 text-blue-500'
                      : scrolled
                        ? 'border-white/10 text-gray-300 hover:text-white'
                        : 'border-slate-100 text-slate-800 hover:text-blue-600'
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {/* Mobile View CV */}
              <a
                href="/assets/NISHEED-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 rounded-full border border-blue-500 px-5 py-3 text-center font-bold text-blue-500"
              >
                View CV ↗
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="mt-3 rounded-full bg-blue-600 px-5 py-3 text-center font-bold text-white hover:bg-blue-700"
              >
                Let's Talk ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
