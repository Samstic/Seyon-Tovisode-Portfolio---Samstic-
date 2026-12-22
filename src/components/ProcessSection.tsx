import React, { useState, useEffect } from 'react';
import { PROCESS_STAGES, METHODOLOGY_SYNTHESIS, ProcessStage } from '../data/process';
import { GlassSurface } from './GlassSurface';
import { Display, Heading, Body, Label } from './Typography';
import { ScrollReveal } from './ui/ScrollReveal';
import { HoloCard } from './ui/HoloCard';

export function ProcessSection() {
  const [activeStageId, setActiveStageId] = useState<string>('idea');

  const currentIndex = PROCESS_STAGES.findIndex((s) => s.id === activeStageId);
  const activeStage: ProcessStage = PROCESS_STAGES[currentIndex] || PROCESS_STAGES[0];

  const goToNext = () => {
    const nextIdx = (currentIndex + 1) % PROCESS_STAGES.length;
    setActiveStageId(PROCESS_STAGES[nextIdx].id);
  };

  const goToPrev = () => {
    const prevIdx = (currentIndex - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length;
    setActiveStageId(PROCESS_STAGES[prevIdx].id);
  };

  // Keyboard accessibility for stage navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't hijack if user is typing in form inputs
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      
      const sectionEl = document.getElementById('process');
      if (!sectionEl) return;
      const rect = sectionEl.getBoundingClientRect();
      const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
      
      if (!isInViewport) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        goToNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);

  return (
    <section
      id="process"
      aria-label="How I Think and How I Build — Process & Methodology"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-slate-200/80 dark:border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Background Architectural Canvas Accents (Controlled, non-neon with ambient breathing) */}
      <div
        className="pointer-events-none absolute top-10 right-1/3 w-[440px] h-[440px] rounded-full bg-[#1A56DB]/[0.04] blur-[150px] animate-ambient-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-1/4 w-[400px] h-[400px] rounded-full bg-[#3B82F6]/[0.035] blur-[140px] animate-ambient-breathe-delayed"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200/80 dark:border-white/[0.06]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              <Label size="sm" accent className="tracking-[0.14em]">
                04 · HOW I WORK
              </Label>
            </div>

            <ScrollReveal as="h2" textClassName="text-slate-900 dark:text-white uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans block">
              HOW I WORK
            </ScrollReveal>

            <ScrollReveal as="p" textClassName="text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-base sm:text-lg block">
              How ideas move from initial intent and user flow into clean code, typographic polish, and multi-device testing.
            </ScrollReveal>
          </div>

          {/* Philosophy Card */}
          <div className="self-start lg:self-end">
            <HoloCard
              preset="glitter"
              intensity={0.4}
              tiltMax={6}
              shadow={false}
              radius={12}
              className="max-w-md"
            >
              <div className="p-3 sm:p-4 rounded-xl bg-white/95 dark:bg-[#101522]/95 border border-slate-200 dark:border-white/[0.07] shadow-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB] dark:bg-blue-400" />
                  <span className="text-[10px] font-semibold tracking-wider text-slate-700 dark:text-slate-300 uppercase">
                    Working Philosophy
                  </span>
                </div>
                <p className="text-xs font-mono font-medium text-[#1A56DB] dark:text-[#60A5FA] tracking-wide">
                  {METHODOLOGY_SYNTHESIS.equation}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  {METHODOLOGY_SYNTHESIS.caption}
                </p>
              </div>
            </HoloCard>
          </div>
        </div>

        {/* Process Continuum */}
        <div className="space-y-8 relative">
          
          {/* Progression Track (All 6 Stages visible and interactive) */}
          <div
            role="tablist"
            aria-label="Process Stages"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3"
          >
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = stage.id === activeStageId;
              const isPast = idx < currentIndex;

              return (
                <HoloCard
                  key={stage.id}
                  preset="rainbow"
                  intensity={isActive ? 0.75 : 0.4}
                  glare={0.35}
                  tiltMax={7}
                  hoverScale={1.02}
                  shadow={false}
                  radius={12}
                  className="w-full h-full"
                >
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${stage.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${stage.id}`}
                    tabIndex={0}
                    onClick={() => setActiveStageId(stage.id)}
                    className={`group relative w-full h-full text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-300 motion-spring cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] ${
                      isActive
                        ? 'bg-blue-50/90 dark:bg-[#131B2B] border-blue-500 dark:border-[#60A5FA]/70 shadow-sm dark:shadow-[0_10px_28px_rgba(26,86,219,0.3)] ring-1 ring-blue-500/30 dark:ring-[#60A5FA]/50 scale-[1.02]'
                        : isPast
                        ? 'bg-white/95 dark:bg-[#0E1420]/80 border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2] hover:bg-slate-50 dark:hover:bg-[#0E1420]/90 shadow-xs'
                        : 'bg-slate-50/80 dark:bg-[#0A0E17]/60 border-slate-200/80 dark:border-white/[0.04] hover:border-slate-300 dark:hover:border-white/[0.15] hover:bg-white dark:hover:bg-[#0E1420]/80'
                    }`}
                  >
                    {/* Top Meta Line: Step Number + Indicator */}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`text-[11px] font-mono font-bold transition-colors ${
                          isActive
                            ? 'text-[#1A56DB] dark:text-[#60A5FA]'
                            : isPast
                            ? 'text-slate-500 dark:text-slate-400'
                            : 'text-slate-400 dark:text-slate-600'
                        }`}
                      >
                        {stage.stepNumber}
                      </span>

                      <span
                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#1A56DB] dark:bg-[#60A5FA] ring-4 ring-blue-500/20 dark:ring-[#60A5FA]/30 scale-125 shadow-[0_0_8px_rgba(26,86,219,0.8)]'
                            : isPast
                            ? 'bg-slate-400'
                            : 'bg-slate-300 dark:bg-white/[0.1]'
                        }`}
                      />
                    </div>

                    {/* Stage Title */}
                    <div
                      className={`font-sans font-bold text-sm sm:text-base tracking-tight uppercase transition-colors ${
                        isActive ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white'
                      }`}
                    >
                      {stage.title}
                    </div>

                    {/* Progression Tag */}
                    <div
                      className={`text-[10px] font-mono uppercase tracking-wider mt-0.5 transition-colors ${
                        isActive ? 'text-slate-600 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {stage.progressionLabel}
                    </div>

                    {/* Active Underline Notch with glowing aura */}
                    {isActive && (
                      <div
                        className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#1A56DB] dark:bg-[#60A5FA] rounded-full shadow-[0_0_8px_rgba(26,86,219,0.8)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </HoloCard>
              );
            })}
          </div>

          {/* Central Active Stage Inspection Surface */}
          <GlassSurface
            variant="elevated"
            rounded="2xl"
            id={`panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeStage.id}`}
            className="p-6 sm:p-10 border border-slate-200 dark:border-white/[0.1] relative overflow-hidden"
          >
            {/* Subtle stage progress track within card */}
            <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/[0.08] mb-8">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-blue-50 dark:bg-[#1A56DB]/20 border border-blue-200 dark:border-[#60A5FA]/30 text-xs font-mono font-bold text-[#1A56DB] dark:text-[#60A5FA]">
                  STAGE {activeStage.stepNumber} / 06
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {activeStage.progressionLabel}
                </span>
              </div>

              {/* Step Navigation Arrows */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous process stage"
                  className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.22] hover:bg-slate-200 dark:hover:bg-white/[0.1] hover:-translate-y-0.5 active:translate-y-0 active:scale-90 motion-spring flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next process stage"
                  className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.22] hover:bg-slate-200 dark:hover:bg-white/[0.1] hover:-translate-y-0.5 active:translate-y-0 active:scale-90 motion-spring flex items-center justify-center text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Stage Detail Grid with smooth animated entrance */}
            <div key={activeStage.id} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start animate-reveal-up">
              
              {/* Left Column: Conceptual Stage Identity & Core Statement */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#1A56DB]" />
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                      {activeStage.tagline}
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight uppercase">
                    {activeStage.title}
                  </h3>
                </div>

                {/* Authoritative Conceptual Description */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#090D15]/80 border border-slate-200 dark:border-white/[0.08] space-y-2">
                  <span className="text-[10px] font-semibold tracking-wider text-[#1A56DB] dark:text-[#60A5FA] uppercase">
                    Core Intent
                  </span>
                  <p className="text-base sm:text-lg text-slate-800 dark:text-slate-100 font-sans font-medium leading-relaxed">
                    "{activeStage.description}"
                  </p>
                </div>

                {/* Focus Scope */}
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase">
                    Primary Focus
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeStage.operationalFocus}
                  </p>
                </div>
              </div>

              {/* Right Column: Execution Deliverables & Human/AI Synergy */}
              <div className="lg:col-span-7 space-y-6 lg:pl-6 lg:border-l lg:border-slate-200 dark:lg:border-white/[0.08]">
                
                {/* Stage Deliverables */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold tracking-wider text-slate-700 dark:text-slate-300 uppercase">
                      Key Deliverables
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {activeStage.deliverables.map((item, i) => (
                      <div
                        key={i}
                        className="p-3 sm:p-3.5 rounded-lg bg-slate-50/80 dark:bg-[#0E1420]/60 border border-slate-200 dark:border-white/[0.06] flex items-start gap-3"
                      >
                        <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">
                          0{i + 1}
                        </span>
                        <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Human Agency + AI Relationship (Grounded, non-hype) */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#0C121D]/90 border border-slate-200 dark:border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-3.5 h-3.5 text-[#1A56DB] dark:text-[#60A5FA]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                      <span className="text-[11px] font-semibold tracking-wider text-slate-800 dark:text-slate-200 uppercase">
                        Perspective &amp; Tools
                      </span>
                    </div>

                    <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                      Philosophy
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {activeStage.aiRelationship}
                  </p>
                </div>

                {/* Continuum Progress Bar & Next Stage Hint */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500 font-mono">Progress:</span>
                    <div className="w-24 sm:w-32 h-1.5 rounded-full bg-slate-200 dark:bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full bg-[#1A56DB] transition-all duration-300"
                        style={{
                          width: `${((currentIndex + 1) / PROCESS_STAGES.length) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="font-mono text-slate-700 dark:text-slate-300">
                      {Math.round(((currentIndex + 1) / PROCESS_STAGES.length) * 100)}%
                    </span>
                  </div>

                  {currentIndex < PROCESS_STAGES.length - 1 ? (
                    <button
                      type="button"
                      onClick={goToNext}
                      className="inline-flex items-center gap-1.5 text-xs text-[#1A56DB] dark:text-[#60A5FA] hover:underline font-medium transition-colors cursor-pointer"
                    >
                      <span>Next: {PROCESS_STAGES[currentIndex + 1].title}</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveStageId('idea')}
                      className="inline-flex items-center gap-1.5 text-xs text-[#1A56DB] dark:text-[#60A5FA] hover:underline font-medium transition-colors cursor-pointer"
                    >
                      <span>Return to {PROCESS_STAGES[0].title}</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                    </button>
                  )}
                </div>

              </div>

            </div>
          </GlassSurface>

        </div>

      </div>
    </section>
  );
}
