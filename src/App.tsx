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
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';

const SECTION_IDS = [
  'about',
  'journey',
  'experience',
  'projects',
  'skills',
  'certifications',
  'contact'
];

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  // Theme hook: default light mode, toggleable to dark mode
  const { isDark, toggleTheme } = useTheme();

  // Active section scroll spy hook
  const activeSection = useActiveSection(SECTION_IDS);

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
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#121413] text-[#191C1B] dark:text-[#F4F3ED] font-sans antialiased selection:bg-[#4E6B56]/20 selection:text-[#191C1B] dark:selection:bg-[#6B8E75]/30 dark:selection:text-[#F4F3ED] transition-colors duration-300">
      {/* Top Sticky Navbar with Active Scrollspy & Theme Toggle */}
      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection onOpenCaseStudy={handleOpenFlagship} />
        
        <AboutSection isActive={activeSection === 'about'} />
        
        <JourneySection isActive={activeSection === 'journey'} />
        
        <ExperienceSection isActive={activeSection === 'experience'} />
        
        <ProjectsSection
          onSelectProject={handleSelectProject}
          isActive={activeSection === 'projects'}
        />
        
        <SkillsSection isActive={activeSection === 'skills'} />
        
        <CertificationsSection isActive={activeSection === 'certifications'} />
        
        <ContactSection isActive={activeSection === 'contact'} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Flagship Case Study Drawer */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={isCaseStudyOpen}
        onClose={handleCloseCaseStudy}
      />
    </div>
  );
}

export default App;
