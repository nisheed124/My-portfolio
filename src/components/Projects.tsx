
import React, { useEffect, useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import { ArrowUpRight } from 'lucide-react';

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

const attendanceImages = [
  '/assets/thumbnails/attendance-dashboard.png',
  '/assets/thumbnails/attendance-leave.png',
  '/assets/thumbnails/attendance-register.png',
];

export const Projects: React.FC<ProjectsProps> = ({
  onSelectProject,
}) => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((previous) =>
        (previous + 1) % attendanceImages.length
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="projects"
      className="w-full bg-[#07070a] text-white pt-16 pb-14 px-6 md:px-16 lg:px-24"
    >
      <style>
        {`
          @keyframes projectFade {
            from { opacity: 0.3; }
            to { opacity: 1; }
          }

          .project-image-fade {
            animation: projectFade 0.5s ease-in-out;
          }
        `}
      </style>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-blue-400 uppercase tracking-[0.25em] text-sm font-bold mb-3">
            What I Have Created
          </p>

          <h2 className="text-5xl md:text-7xl font-black">
            MY PROJECTS<span className="text-blue-500">.</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-xl">
            A collection of my academic projects and practical learning experiences.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PORTFOLIO_PROJECTS.map((project, index) => {
            const isAttendance = project.id === 'attendance-system';

            const image = isAttendance
              ? attendanceImages[currentImage]
              : project.poster;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className="group text-left rounded-2xl overflow-hidden
                  bg-[#111116] border border-white/10
                  hover:border-blue-500/60
                  transition-all duration-300 hover:-translate-y-2"
              >
                <div className="overflow-hidden aspect-video">
                  <img
                    key={image}
                    src={image}
                    alt={project.title}
                    className={`w-full h-full object-cover
                      group-hover:scale-105 transition-transform duration-500
                      ${isAttendance ? 'project-image-fade' : ''}`}
                  />
                </div>

                <div className="p-6">
                  <p className="text-blue-400 text-xs font-bold tracking-widest mb-3">
                    PROJECT {String(index + 1).padStart(2, '0')}
                  </p>

                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <ArrowUpRight
                      size={22}
                      className="text-blue-400 shrink-0 group-hover:translate-x-1
                        group-hover:-translate-y-1 transition-transform"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
};
