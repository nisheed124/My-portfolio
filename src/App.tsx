
import { useEffect, useState } from 'react';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { About } from './components/About';
import MyJourney from './components/MyJourney';
import Experience from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

import { PORTFOLIO_PROJECTS, SITE } from './data/portfolioData';
import type { Project } from './data/portfolioData';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.title = SITE.pageTitle;

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleNavigate = (direction: 1 | -1) => {
    if (!selectedProject) return;

    const idx = PORTFOLIO_PROJECTS.findIndex(
      (project) => project.id === selectedProject.id
    );

    if (idx === -1) return;

    const nextIdx =
      (idx + direction + PORTFOLIO_PROJECTS.length) %
      PORTFOLIO_PROJECTS.length;

    setSelectedProject(PORTFOLIO_PROJECTS[nextIdx]);
  };

  const handleInquire = () => {
    setIsModalOpen(false);

    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative isolate min-h-screen flex flex-col overflow-hidden bg-[#08090d] font-sans text-gray-100 selection:bg-[#2563eb] selection:text-white">

      {/* Navigation */}
      <Navbar />

      {/* Portfolio sections */}
      <main className="relative z-10 w-full flex-1">

        {/* 01 - Home */}
        <Hero />
        <Stats />

        {/* 02 - About Me */}
        <About />

        {/* 03 - My Journey */}
        <MyJourney />

        {/* 04 - Experience */}
        <Experience />

        {/* 05 - Projects */}
        <Projects onSelectProject={handleSelectProject} />

        {/* 06 - Skills */}
        <Skills />

        {/* 07 - Certifications & Achievements */}
        <Certifications />

        {/* 08 - Contact */}
        <Contact />

      </main>

      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>

      {/* Project Video Modal */}
      <VideoModal
        project={isModalOpen ? selectedProject : null}
        onClose={handleCloseModal}
        onNavigate={handleNavigate}
        onInquire={handleInquire}
      />

    </div>
  );
}

export default App;
