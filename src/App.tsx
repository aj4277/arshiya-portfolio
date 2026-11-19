import { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CaseStudyModal } from './components/ui/CaseStudyModal';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { JourneySection } from './sections/JourneySection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { ContactSection } from './sections/ContactSection';
import { projectsData } from './data/projectsData';
import type { ProjectItem } from './types/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  // Default flagship project
  const flagshipProject = projectsData.find(p => p.id === 'hr-recruitment-assistant') || projectsData[0];

  const handleOpenFlagship = () => {
    setSelectedProject(flagshipProject);
    setIsCaseStudyOpen(true);
  };

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setIsCaseStudyOpen(true);
  };

  const handleCloseCaseStudy = () => {
    setIsCaseStudyOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#191C1B] font-sans antialiased selection:bg-[#4E6B56]/15 selection:text-[#191C1B]">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        <HeroSection onOpenCaseStudy={handleOpenFlagship} />
        <AboutSection />
        <JourneySection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={handleSelectProject} />
        <SkillsSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Case Study Drawer */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={isCaseStudyOpen}
        onClose={handleCloseCaseStudy}
      />
    </div>
  );
}

export default App;
