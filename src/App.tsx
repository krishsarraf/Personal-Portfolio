import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSkillsSection } from './components/AboutSkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AdminDataSection } from './components/AdminDataSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PortfolioHero } from './components/PortfolioHero';
import {
  AboutModal,
  ContactModal,
  InboxModal,
  ProjectModal,
} from './components/PortfolioModals';
import { PortfolioNavbar } from './components/PortfolioNavbar';
import { ProjectsSection, type ProjectItem } from './components/ProjectsSection';
import { ScrollProgressBar } from './components/ScrollReveal';
import { SkillsSection } from './components/SkillsSection';

export type ThemeMode = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return window.localStorage.getItem('ks_theme') === 'dark'
        ? 'dark'
        : 'light';
    } catch {
      return 'light';
    }
  });
  const [activeSection, setActiveSection] = useState('home');
  const [contactOpen, setContactOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [inboxOpen, setInboxOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem('ks_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'experience',
      'education',
      'achievements',
      'projects',
      'contact',
    ];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadCV = async () => {
    const cvUrl =
      '/assets/aistudio/WhatsApp_Image_2026-11-13_at_10.13.41_PM_f6e4aa39.jpeg';
    try {
      const response = await fetch(cvUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = 'Krish-Sarraf-CV.jpeg';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } catch {
      const link = document.createElement('a');
      link.href = cvUrl;
      link.download = 'Krish-Sarraf-CV.jpeg';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F4F0E6] dark:bg-[#121520] text-[#111111] dark:text-[#F5F2EB] transition-colors duration-200">
        <ScrollProgressBar />
        <PortfolioNavbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenContact={() => setContactOpen(true)}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <main>
          <PortfolioHero onDownloadCV={handleDownloadCV} />
          <AboutSkillsSection onLearnMore={() => setAboutOpen(true)} />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <AchievementsSection />
          <ProjectsSection
            onSelectProject={(project) => setSelectedProject(project)}
          />
        </main>

        <ContactFooter
          onOpenContact={() => setContactOpen(true)}
          onOpenInbox={() => setInboxOpen(true)}
          onDownloadCV={handleDownloadCV}
          onOpenAdmin={() => setAdminOpen(true)}
        />

        <ContactModal
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
        <AboutModal
          open={aboutOpen}
          onClose={() => setAboutOpen(false)}
          onDownloadCV={handleDownloadCV}
        />
        <InboxModal
          open={inboxOpen}
          onClose={() => setInboxOpen(false)}
        />
        <AdminDataSection
          open={adminOpen}
          onClose={() => setAdminOpen(false)}
        />
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContact={() => setContactOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
