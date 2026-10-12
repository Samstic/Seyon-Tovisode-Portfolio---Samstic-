import { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { FloatingContactButton } from './components/FloatingContactButton';
import { ScrollCoinTransition } from './components/ScrollCoinTransition';
import { MilestoneNotice } from './components/MilestoneNotice';
import { NavItem } from './data/portfolio';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('home');
  const [notice, setNotice] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    badge?: string;
  }>({
    isOpen: false,
    title: '',
    message: '',
  });

  // Track active section as the visitor scrolls
  useEffect(() => {
    const sectionIds = ['home', 'capabilities', 'work', 'about', 'process', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 220; // Offset for sticky header height

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSectionId(sectionIds[i]);
            return;
          }
        }
      }
      setActiveSectionId('home');
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (item: NavItem) => {
    const el = document.getElementById(item.id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreClick = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const closeNotice = () => {
    setNotice((prev) => ({ ...prev, isOpen: false }));
  };

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#F8FAFC] dark:bg-[#0B0F17] text-slate-900 dark:text-[#DFE2EE] font-sans antialiased selection:bg-[#1A56DB] selection:text-white flex flex-col justify-between overflow-x-hidden transition-colors">
        
        {/* Background Architectural Canvas Grid Lines (Ultra subtle, restrained) */}
        <div
          className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.035)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
          aria-hidden="true"
        />

        {/* Application Sticky Header */}
        <Header
          activeSectionId={activeSectionId}
          onNavClick={handleNavClick}
          onCtaClick={handleContactClick}
        />

        {/* Main Content Area - Strictly Ordered Sequence */}
        <main className="relative z-10 flex-1 flex flex-col justify-center">
          {/* 01 — HERO */}
          <Hero
            onExploreClick={handleExploreClick}
            onContactClick={handleContactClick}
          />

          {/* 02 — CAPABILITIES */}
          <CapabilitiesSection />

          {/* 03 — WORK */}
          <ProjectsSection />

          {/* 04 — ABOUT */}
          <AboutSection />

          {/* 05 — HOW I THINK / HOW I BUILD */}
          <ProcessSection />

          {/* 06 — CONTACT */}
          <ContactSection />
        </main>

        {/* 07 — FOOTER */}
        <Footer onNavClick={handleNavClick} />

        {/* Signature Scroll-Driven 3D Coin Portrait Transition */}
        <ScrollCoinTransition />

        {/* Intelligent Floating Contact Button with Micro-Glitch Accent */}
        <FloatingContactButton />

        {/* Back to Top subtle interaction */}
        <BackToTop />

        {/* Milestone Modal Notice for auxiliary triggers */}
        <MilestoneNotice
          isOpen={notice.isOpen}
          onClose={closeNotice}
          title={notice.title}
          message={notice.message}
          badge={notice.badge}
        />
      </div>
    </ThemeProvider>
  );
}
