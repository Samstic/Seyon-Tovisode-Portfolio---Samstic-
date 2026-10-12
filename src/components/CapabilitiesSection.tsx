import React, { useState } from 'react';
import {
  CAPABILITIES,
  CANDIDATE_TECHNOLOGIES,
  VERIFIED_PORTFOLIO_PROJECTS,
  Capability,
  Technology,
} from '../data/capabilities';
import { GlassSurface } from './GlassSurface';
import { Display, Heading, Body, Label } from './Typography';

export function CapabilitiesSection() {
  const [activeCapabilityId, setActiveCapabilityId] = useState<string | null>(null);
  const [selectedTechId, setSelectedTechId] = useState<string>('react');

  const activeCapability = CAPABILITIES.find((c) => c.id === activeCapabilityId) || null;
  const selectedTech =
    CANDIDATE_TECHNOLOGIES.find((t) => t.id === selectedTechId) || CANDIDATE_TECHNOLOGIES[0];

  const handleCapabilityToggle = (id: string) => {
    if (activeCapabilityId === id) {
      setActiveCapabilityId(null);
    } else {
      setActiveCapabilityId(id);
      // Auto-focus first matching technology
      const cap = CAPABILITIES.find((c) => c.id === id);
      if (cap && cap.associatedTechIds.length > 0) {
        setSelectedTechId(cap.associatedTechIds[0]);
      }
    }
  };

  return (
    <section
      id="capabilities"
      aria-label="Capabilities and Technology Experience"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Background Architectural Canvas Accents (Controlled, non-neon with ambient breathing) */}
      <div
        className="pointer-events-none absolute top-10 right-1/4 w-[420px] h-[420px] rounded-full bg-[#1A56DB]/[0.05] blur-[150px] animate-ambient-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 left-10 w-[380px] h-[380px] rounded-full bg-[#3B82F6]/[0.04] blur-[140px] animate-ambient-breathe-delayed"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              <Label size="sm" accent className="tracking-[0.14em]">
                01 · CAPABILITIES &amp; TOOLS
              </Label>
            </div>
            
            <Display size="lg" className="text-white uppercase tracking-tight">
              CAPABILITIES
            </Display>
            
            <Body size="lg" className="text-slate-300 max-w-xl leading-relaxed">
              Core competencies, frameworks, and practical tools used across frontend engineering, backend development, and interface design.
            </Body>
          </div>

          {/* Quick Explanatory Filter Indicator */}
          <div className="flex items-center gap-2 self-start lg:self-end text-xs text-slate-400">
            <span className="inline-block w-2 h-2 rounded-full bg-[#60A5FA]" />
            <span>Select a capability to highlight related tools</span>
          </div>
        </div>

        {/* LAYER 1: WHAT I DO (Capabilities Grid) */}
        <div className="space-y-4 mb-16">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold tracking-wider uppercase text-slate-400">
              Areas of Focus
            </span>
            {activeCapabilityId && (
              <button
                onClick={() => setActiveCapabilityId(null)}
                className="text-xs text-[#60A5FA] hover:text-white transition-colors cursor-pointer"
              >
                Clear Filter (View All)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5 sm:gap-4">
            {CAPABILITIES.map((cap) => {
              const isActive = activeCapabilityId === cap.id;
              return (
                <button
                  key={cap.id}
                  onClick={() => handleCapabilityToggle(cap.id)}
                  aria-pressed={isActive}
                  className={`group text-left p-4 sm:p-5 rounded-xl transition-all duration-200 cursor-pointer border flex flex-col justify-between min-h-[170px] hover:-translate-y-0.5 active:translate-y-0 ${
                    isActive
                      ? 'bg-[#151D2C] border-blue-500/60 shadow-md ring-1 ring-blue-500/40'
                      : 'bg-[#101522] hover:bg-[#141C2B] border-white/[0.07] hover:border-white/[0.18]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-400">
                        {isActive ? 'Filtered' : 'Focus'}
                      </span>
                      <span
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          isActive ? 'bg-[#60A5FA]' : 'bg-slate-700'
                        }`}
                      />
                    </div>
                    <h3 className="font-sans font-bold text-sm sm:text-base text-white tracking-tight leading-snug group-hover:text-white">
                      {cap.name}
                    </h3>
                    <p className="font-sans text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {cap.subtitle}
                    </p>
                  </div>

                  <div className="mt-4 pt-2.5 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
                    <span>{cap.associatedTechIds.length} Tools</span>
                    <span className="text-[#60A5FA] group-hover:translate-x-0.5 transition-transform duration-200">
                      {isActive ? 'Deselect' : 'Filter →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* LAYER 2: WHAT TECHNOLOGIES I WORK WITH (Technology Matrix) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-400 block">
                Technical Stack &amp; Core Tools
              </span>
              <p className="text-xs text-slate-400 mt-0.5">
                {activeCapability
                  ? `Tools and technologies used in: ${activeCapability.name}`
                  : 'Core technologies used across development, design, and deployment.'}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-400">
              {CANDIDATE_TECHNOLOGIES.length} Technologies
            </span>
          </div>

          {/* Structured Tech Grid: Strict Alignment & Consistent Visual Weight */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {CANDIDATE_TECHNOLOGIES.map((tech) => {
              const isSelected = selectedTechId === tech.id;
              const isAssociated = activeCapability
                ? activeCapability.associatedTechIds.includes(tech.id)
                : true;

              return (
                <button
                  key={tech.id}
                  onClick={() => setSelectedTechId(tech.id)}
                  aria-selected={isSelected}
                  className={`group relative p-3.5 sm:p-4 rounded-xl text-left transition-all duration-300 motion-spring cursor-pointer border flex flex-col justify-between min-h-[110px] hover:-translate-y-0.5 active:translate-y-0 ${
                    isSelected
                      ? 'bg-[#162032] border-[#3B82F6]/70 shadow-[0_10px_24px_rgba(26,86,219,0.35)] ring-1 ring-[#60A5FA]/50 scale-[1.02]'
                      : isAssociated
                      ? 'bg-[#0E1420]/80 hover:bg-[#131B2A] border-white/[0.08] hover:border-white/[0.22] hover:shadow-[0_6px_18px_rgba(0,0,0,0.35)]'
                      : 'bg-[#0A0E16]/40 border-white/[0.04] opacity-35 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    {/* Consistent High-Precision SVG Logo Container */}
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 motion-spring ${
                        isSelected
                          ? 'bg-[#1A56DB] text-white shadow-[0_0_16px_rgba(26,86,219,0.6)] scale-105'
                          : 'bg-white/[0.05] text-slate-200 group-hover:text-white group-hover:bg-white/[0.1] group-hover:scale-105'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 fill-current transition-transform duration-200"
                        viewBox={tech.viewBox || '0 0 24 24'}
                        aria-hidden="true"
                      >
                        <path d={tech.svgPath} />
                      </svg>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-300 uppercase transition-colors">
                      {tech.symbol}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="font-sans font-semibold text-xs sm:text-sm text-slate-100 block group-hover:text-white truncate transition-colors">
                      {tech.name}
                    </span>
                    <span className="font-sans text-[11px] text-slate-400 block truncate mt-0.5">
                      {tech.category}
                    </span>
                  </div>

                  {/* Active Indicator Pip */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#60A5FA] shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* LAYER 3: CONTEXTUAL TECHNOLOGY INSPECTOR PANEL */}
        {selectedTech && (
          <div className="mt-8">
            <GlassSurface
              key={selectedTech.id}
              variant="elevated"
              rounded="xl"
              className="p-5 sm:p-7 border border-white/[0.12] bg-[#0E1420]/90 shadow-2xl transition-all duration-300 animate-reveal-up"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Tech Profile Summary */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1A56DB] text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(26,86,219,0.4)] motion-spring">
                    <svg
                      className="w-6 h-6 fill-current"
                      viewBox={selectedTech.viewBox || '0 0 24 24'}
                      aria-hidden="true"
                    >
                      <path d={selectedTech.svgPath} />
                    </svg>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-sans font-bold text-base sm:text-lg text-white">
                        {selectedTech.name}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.08] text-slate-300 uppercase">
                        {selectedTech.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {selectedTech.description}
                    </p>
                  </div>
                </div>

                {/* Associated Disciplines */}
                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-white/[0.08] lg:pl-6">
                  <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-slate-400 block">
                    Supported Capabilities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CAPABILITIES.filter((c) => c.associatedTechIds.includes(selectedTech.id)).map(
                      (cap) => (
                        <button
                          key={cap.id}
                          onClick={() => setActiveCapabilityId(cap.id)}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-white/[0.06] hover:bg-[#1A56DB]/30 text-slate-200 hover:text-white border border-white/[0.08] hover:border-white/[0.2] hover:-translate-y-0.5 motion-spring transition-all cursor-pointer text-left"
                        >
                          {cap.name}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Project Connection Structure */}
                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-white/[0.08] lg:pl-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-slate-400 block">
                      Live Project Integration
                    </span>
                    <a
                      href="#work"
                      className="group/link inline-flex items-center gap-1 text-[10px] text-[#60A5FA] hover:text-white transition-colors"
                    >
                      <span>View Exhibition</span>
                      <span className="inline-block transition-transform duration-200 group-hover/link:translate-y-0.5">↓</span>
                    </a>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Explore live completed production builds (<span className="text-slate-300">Phynie's Kitchen</span>,{' '}
                    <span className="text-slate-300">Art Gallery</span>,{' '}
                    <span className="text-slate-300">VisionContext AI</span>,{' '}
                    <span className="text-slate-300">Eden Bible</span>) in the Work showcase below.
                  </p>
                </div>

              </div>
            </GlassSurface>
          </div>
        )}
      </div>
    </section>
  );
}
