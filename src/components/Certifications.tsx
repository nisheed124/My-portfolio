
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const eyCertificates = Array.from(
  { length: 12 },
  (_, index) => `/assets/certificates/EY${index + 1}.jpeg`
);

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
  const [eyIndex, setEyIndex] = useState(0);
  const [viewerImage, setViewerImage] = useState<string | null>(null);
  const [viewerIsEY, setViewerIsEY] = useState(false);

  // Automatically change EY certificate every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setEyIndex((previous) => (previous + 1) % 12);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // GSAP animations
  useEffect(() => {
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
        { opacity: 0, y: 45 },
        {
          opacity: 1,
          y: 0,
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

  // Close viewer with Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setViewerImage(null);
      }

      if (viewerImage && viewerIsEY) {
        if (event.key === 'ArrowRight') {
          nextEY();
        }

        if (event.key === 'ArrowLeft') {
          previousEY();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewerImage, viewerIsEY]);

  const previousEY = () => {
    setEyIndex((previous) => (previous - 1 + 12) % 12);
  };

  const nextEY = () => {
    setEyIndex((previous) => (previous + 1) % 12);
  };

  const openCertificate = (image: string, isEY = false) => {
    setViewerImage(image);
    setViewerIsEY(isEY);
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#08090d] px-6 pt-16 pb-12 md:pt-20 md:pb-14"
    >
      <div className="pointer-events-none absolute left-[-150px] top-1/3 h-80 w-80 rounded-full bg-blue-600/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="cert-heading mb-10">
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
        <div className="cert-gallery grid grid-cols-1 items-start gap-8 md:grid-cols-2 lg:grid-cols-3">

          {/* Deloitte and Cisco */}
          {certificates.map((cert) => (
            <div
              key={cert.number}
              className="cert-card group relative rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.045] md:p-5"
            >
              <button
                type="button"
                onClick={() => openCertificate(cert.image)}
                aria-label={`View ${cert.title} certificate`}
                className="block w-full cursor-zoom-in overflow-hidden rounded-xl border border-gray-200/10 bg-white"
              >
                <img
                  src={cert.image}
                  alt={`${cert.organization} certificate`}
                  className={`${cert.ratio} w-full object-contain transition-transform duration-700 group-hover:scale-[1.025]`}
                />
              </button>

              <div className="px-2 pb-2 pt-7">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-xs tracking-[0.25em] text-blue-400">
                    CERTIFICATE {cert.number}
                  </span>
                  <Award size={22} className="text-gray-500" />
                </div>

                <h3 className="text-2xl font-semibold leading-tight text-white">
                  {cert.title}
                </h3>

                <p className="mt-4 text-base text-gray-300">
                  {cert.organization}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Issued by {cert.issuer}
                </p>

                <div className="mt-6 flex items-center border-t border-white/10 pt-5">
                  <span className="text-xs tracking-widest text-gray-500">
                    {cert.date}
                  </span>
                  <span className="ml-auto text-xs tracking-widest text-blue-400">
                    CLICK TO VIEW
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* EY - 12 Certificates */}
          <div className="cert-card group relative rounded-2xl border border-white/10 bg-white/[0.025] p-4 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.045] md:p-5">

            <button
              type="button"
              onClick={() => openCertificate(eyCertificates[eyIndex], true)}
              aria-label="View EY certificate"
              className="relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-gray-200/10 bg-white"
            >
              <img
                src={eyCertificates[eyIndex]}
                alt={`EY Certificate ${eyIndex + 1}`}
                className="aspect-[16/9] w-full object-contain"
              />

              <span className="absolute bottom-3 right-3 rounded-full bg-black/80 px-3 py-1 text-xs text-white">
                {eyIndex + 1} / 12
              </span>
            </button>

            <div className="px-2 pb-2 pt-7">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-xs tracking-[0.25em] text-blue-400">
                  CERTIFICATES 03 / 12
                </span>
                <Award size={22} className="text-gray-500" />
              </div>

              <h3 className="text-2xl font-semibold leading-tight text-white">
                EY Learning Programme
              </h3>

              <p className="mt-4 text-base text-gray-300">
                Professional Learning & Development
              </p>

              <p className="mt-2 text-sm text-gray-500">
                12 Certificates from the same programme
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                <span className="text-xs font-semibold tracking-widest text-gray-400">
                  {eyIndex + 1} / 12
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={previousEY}
                    aria-label="Previous EY certificate"
                    className="rounded-full border border-white/15 p-2 text-white transition hover:bg-blue-600"
                  >
                    <ChevronLeft size={19} />
                  </button>

                  <button
                    type="button"
                    onClick={nextEY}
                    aria-label="Next EY certificate"
                    className="rounded-full border border-white/15 p-2 text-white transition hover:bg-blue-600"
                  >
                    <ChevronRight size={19} />
                  </button>
                </div>

                <span className="text-xs tracking-widest text-blue-400">
                  AUTO SLIDE
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-10 flex items-center justify-between border-t border-white/10 pt-7">
          <span className="text-xs tracking-[0.2em] text-gray-600">
            CONTINUOUS LEARNING
          </span>

          <span className="text-xs text-gray-600">
            14 CERTIFICATES
          </span>
        </div>
      </div>

      {/* Same-page certificate viewer */}
      {viewerImage && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 p-4 md:p-10"
          onClick={() => setViewerImage(null)}
        >
          <button
            type="button"
            onClick={() => setViewerImage(null)}
            aria-label="Close certificate viewer"
            className="absolute right-5 top-5 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-blue-600"
          >
            <X size={24} />
          </button>

          {viewerIsEY && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                previousEY();
              }}
              aria-label="Previous certificate"
              className="absolute left-3 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-blue-600 md:left-8"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          <img
            src={viewerIsEY ? eyCertificates[eyIndex] : viewerImage}
            alt="Certificate preview"
            className="max-h-[85vh] max-w-[85vw] rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />

          {viewerIsEY && (
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                nextEY();
              }}
              aria-label="Next certificate"
              className="absolute right-3 z-10 rounded-full border border-white/20 bg-white/10 p-3 text-white hover:bg-blue-600 md:right-8"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {viewerIsEY && (
            <span className="absolute bottom-5 rounded-full bg-white/10 px-5 py-2 text-sm text-white">
              EY Certificate {eyIndex + 1} / 12
            </span>
          )}
        </div>
      )}
    </section>
  );
}

export default Certifications;
