
import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    number: '01',
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte Australia',
    issuer: 'Forage',
    date: '13 March 2026',
    image: '/assets/certificates/Deloitte-Data-Analytics-Job-Simulation.png',
    ratio: 'aspect-[16/9]',
  },
  {
    number: '02',
    title: 'Data Analytics Essentials',
    organization: 'Cisco Networking Academy',
    issuer: 'Cisco Networking Academy',
    date: '24 May 2026',
    image: '/assets/certificates/Cisco-Data-Analytics-Essentials.png',
    ratio: 'aspect-[16/10]',
  },
];

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cert-heading',
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cert-heading',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.cert-card',
        {
          opacity: 0,
          x: (index) => index === 0 ? -65 : 65,
          y: 45,
          rotateY: (index) => index === 0 ? -8 : 8,
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotateY: 0,
          duration: 1.1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cert-gallery',
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    gsap.to(card, {
      rotateY: x * 7,
      rotateX: -y * 7,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 1000,
    });
  };

  const handleMouseLeave = (
    event: React.MouseEvent<HTMLDivElement>
  ) => {
    gsap.to(event.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08090d] px-6 py-28 md:py-36"
    >
      <div className="pointer-events-none absolute left-[-150px] top-1/3 h-80 w-80 rounded-full bg-blue-600/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Heading */}
        <div className="cert-heading mb-16">
          <p className="mb-5 text-xs tracking-[0.3em] text-blue-400">
            07 / CERTIFICATIONS & ACHIEVEMENTS
          </p>

          <h2 className="text-5xl font-medium text-white md:text-7xl">
            Certifications<span className="text-gray-500">.</span>
          </h2>

          <p className="mt-6 max-w-xl text-gray-400">
            Professional certifications and learning experiences.
          </p>
        </div>

        {/* Certificate Gallery */}
        <div
          className="cert-gallery grid grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-8"
          style={{ perspective: '1200px' }}
        >
          {certificates.map((cert) => (
            <div
              key={cert.number}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="cert-card group relative rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.045] hover:shadow-[0_25px_70px_rgba(37,99,235,0.12)] md:p-5"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Certificate image */}
              <a
                href={cert.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${cert.title} certificate`}
                className="block overflow-hidden rounded-xl border border-gray-200/10 bg-white"
              >
                <img
                  src={cert.image}
                  alt={`${cert.organization} certificate`}
                  className={`${cert.ratio} w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]`}
                />
              </a>

              {/* Certificate details */}
              <div className="px-2 pb-2 pt-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs tracking-[0.25em] text-blue-400">
                    CERTIFICATE {cert.number}
                  </span>

                  <Award
                    size={22}
                    className="text-gray-500 transition-colors duration-300 group-hover:text-blue-400"
                  />
                </div>

                <h3 className="text-2xl font-semibold leading-tight text-white md:text-3xl">
                  {cert.title}
                </h3>

                <p className="mt-4 text-base text-gray-300">
                  {cert.organization}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Issued by {cert.issuer}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs tracking-widest text-gray-500">
                    {cert.date}
                  </span>

                  <a
                    href={cert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs tracking-widest text-blue-400 transition-all duration-300 hover:gap-4"
                  >
                    VIEW
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 flex items-center justify-between border-t border-white/10 pt-7">
          <span className="text-xs tracking-[0.2em] text-gray-600">
            CONTINUOUS LEARNING
          </span>

          <span className="text-xs text-gray-600">
            02 CERTIFICATIONS
          </span>
        </div>

      </div>
    </section>
  );
}

export default Certifications;
