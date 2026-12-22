import React, { useState, useEffect, useRef } from 'react';
import { VERIFIED_PROJECTS, Project } from '../data/projects';
import { ProjectBrowserPreview } from './ProjectBrowserPreview';
import { ProjectExpandedModal } from './ProjectExpandedModal';
import { Body, Label, Display } from './Typography';
import { ScrollReveal } from './ui/ScrollReveal';
import { HoloCard } from './ui/HoloCard';

export function ProjectsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpandedDetails, setIsExpandedDetails] = useState(false);
  const [isImmersiveModalOpen, setIsImmersiveModalOpen] = useState(false);
  
  // Touch swipe handling for mobile
  const touchStartXRef = useRef<number | null>(null);

  const currentProject: Project = VERIFIED_PROJECTS[currentIndex];
  const totalProjects = VERIFIED_PROJECTS.length;

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalProjects);
    setIsExpandedDetails(false);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
    setIsExpandedDetails(false);
  };

  const selectProject = (index: number) => {
    setCurrentIndex(index);
    setIsExpandedDetails(false);
  };

  // Keyboard navigation (Left / Right arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'ArrowRight') {
        goToNext();
      } else if (e.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Touch swipe gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (diff > 50) {
      goToNext();
    } else if (diff < -50) {
      goToPrev();
    }
    touchStartXRef.current = null;
  };

  return (
    <section
      id="work"
      aria-label="Completed Projects and Work Showcase"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-slate-200/80 dark:border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Background Architectural Canvas Glows with Ambient Breathing */}
      <div
        className="pointer-events-none absolute top-20 left-10 w-[500px] h-[500px] rounded-full bg-[#1A56DB]/[0.05] blur-[160px] animate-ambient-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-[#3B82F6]/[0.035] blur-[150px] animate-ambient-breathe-delayed"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              <Label size="sm" accent className="tracking-[0.14em]">
                02 · SELECTED WORK
              </Label>
            </div>

            <ScrollReveal as="h2" textClassName="text-slate-900 dark:text-white uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans block">
              WORK
            </ScrollReveal>

            <ScrollReveal as="p" textClassName="text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-base sm:text-lg block">
              Selected web applications, interface design projects, and interactive tools built for production.
            </ScrollReveal>
          </div>

          {/* Index Counter & Navigation Controls */}
          <div className="flex items-center gap-4 self-start lg:self-end">
            <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
              <span className="text-slate-900 dark:text-white font-semibold">{currentProject.number}</span>
              <span>/</span>
              <span>0{totalProjects}</span>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 dark:bg-white/[0.04] p-1 rounded-xl border border-slate-200 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous project"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/[0.1] hover:-translate-y-0.5 active:translate-y-0 active:scale-90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next project"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/[0.1] hover:-translate-y-0.5 active:translate-y-0 active:scale-90 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* MAIN FEATURED EXHIBITION STAGE */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-2xl overflow-hidden bg-white dark:bg-[#0E131E] border border-slate-200 dark:border-white/[0.08] shadow-lg dark:shadow-xl transition-all duration-300"
        >
          {/* Subtle Progress Timeline Bar along top edge */}
          <div className="w-full h-1 bg-slate-100 dark:bg-white/[0.06] overflow-hidden">
            <div
              className="h-full bg-[#1A56DB] dark:bg-blue-500 transition-all duration-500 ease-out"
              style={{ width: `${((currentIndex + 1) / totalProjects) * 100}%` }}
            />
          </div>

          <div
            key={currentProject.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-8 lg:p-12 items-center animate-reveal-up"
          >
            
            {/* Column 1: Editorial Meta & Narrative (5 cols on desktop) */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 order-2 lg:order-1">
              
              {/* Category & Status Strip */}
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 text-[#1A56DB] dark:text-[#60A5FA] text-[11px] font-mono uppercase tracking-wider font-semibold">
                  {currentProject.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Live Site
                </span>
              </div>

              {/* Project Title & Short Verified Description */}
              <div className="space-y-3">
                <ScrollReveal
                  as="h3"
                  textClassName="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight block"
                >
                  {currentProject.title}
                </ScrollReveal>
                
                <Body size="md" className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {currentProject.shortDescription}
                </Body>
              </div>

              {/* Primary Call to Action & Expand Viewport Trigger */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={currentProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1A56DB] hover:bg-[#2563EB] hover:-translate-y-0.5 text-white text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-md group"
                >
                  <span>Visit Live Site</span>
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>

                {/* Expand Preview Window */}
                <button
                  type="button"
                  onClick={() => setIsImmersiveModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] hover:-translate-y-0.5 dark:text-slate-200 dark:hover:text-white border border-slate-200 dark:border-white/[0.1] hover:border-slate-300 dark:hover:border-white/[0.2] text-xs font-semibold tracking-wider uppercase transition-all duration-200 cursor-pointer shadow-xs"
                >
                  <svg className="w-4 h-4 text-[#1A56DB] dark:text-[#60A5FA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span>Preview</span>
                </button>
              </div>

              {/* More About This Project Disclosure */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsExpandedDetails(!isExpandedDetails)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer py-1"
                >
                  <span className="font-semibold uppercase tracking-wider text-[11px]">
                    {isExpandedDetails ? 'Hide Details' : 'Project Details'}
                  </span>
                  <svg
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isExpandedDetails ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isExpandedDetails && currentProject.details && (
                  <div className="mt-3 p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06] space-y-2 animate-in fade-in duration-200 text-slate-700 dark:text-slate-300">
                    <div className="text-xs leading-relaxed">
                      {currentProject.details.overview}
                    </div>
                    <div className="pt-2 border-t border-slate-200/80 dark:border-white/[0.04] flex flex-wrap gap-y-1 gap-x-3 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      <span>Host: {currentProject.platform}</span>
                      <span>•</span>
                      <span>Target: {currentProject.domain}</span>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Column 2: Reusable Browser Preview Window (7 cols on desktop) */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <ProjectBrowserPreview
                project={currentProject}
                onExpand={() => setIsImmersiveModalOpen(true)}
              />
            </div>

          </div>
        </div>

        {/* BOTTOM PROJECT EXHIBITION RAIL (Direct Access Tabs) */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {VERIFIED_PROJECTS.map((proj, idx) => {
            const isSelected = currentIndex === idx;
            return (
              <HoloCard
                key={proj.id}
                preset="bursts"
                intensity={isSelected ? 0.7 : 0.4}
                glare={0.3}
                tiltMax={7}
                hoverScale={1.02}
                shadow={false}
                radius={12}
                className="w-full h-full"
              >
                <button
                  type="button"
                  onClick={() => selectProject(idx)}
                  aria-selected={isSelected}
                  className={`w-full h-full text-left p-4 rounded-xl transition-all duration-300 motion-spring cursor-pointer border flex flex-col justify-between min-h-[100px] shadow-xs ${
                    isSelected
                      ? 'bg-blue-50/90 dark:bg-[#131B2A] border-blue-500/80 dark:border-[#3B82F6]/70 shadow-sm ring-1 ring-blue-500/30 dark:ring-[#60A5FA]/50 scale-[1.01]'
                      : 'bg-white/95 dark:bg-[#0E1420]/80 hover:bg-slate-50 dark:hover:bg-[#131B2A]/90 border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/[0.18]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-semibold">
                      {proj.number}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full transition-all duration-300 ${
                        isSelected ? 'bg-[#1A56DB] dark:bg-[#60A5FA] shadow-[0_0_8px_rgba(26,86,219,0.8)] scale-125' : 'bg-slate-300 dark:bg-slate-700'
                      }`}
                    />
                  </div>

                  <div className="mt-2">
                    <span className="font-sans font-semibold text-sm text-slate-900 dark:text-slate-100 block truncate">
                      {proj.title}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 block truncate mt-0.5">
                      {proj.domain}
                    </span>
                  </div>
                </button>
              </HoloCard>
            );
          })}
        </div>

      </div>

      {/* Expanded Preview Modal */}
      <ProjectExpandedModal
        project={currentProject}
        isOpen={isImmersiveModalOpen}
        onClose={() => setIsImmersiveModalOpen(false)}
      />
    </section>
  );
}
