import React, { useState } from 'react';
import {
  CAPABILITIES,
  CANDIDATE_TECHNOLOGIES,
  DESIGN_TOOLS,
  Capability,
  Technology,
  DesignTool,
} from '../data/capabilities';
import { GlassSurface } from './GlassSurface';
import { Display, Heading, Body, Label } from './Typography';
import { ScrollReveal } from './ui/ScrollReveal';
import { HoloCard } from './ui/HoloCard';

function renderCapabilityIcon(id: string) {
  switch (id) {
    case 'graphic-design':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8" cy="8" r="2" />
          <path d="M14 6h4M14 10h4M6 15h12M6 18h8" strokeLinecap="round" />
        </svg>
      );
    case 'web-design':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <rect x="2" y="4" width="13" height="11" rx="1.5" />
          <path d="M2 7.5h13M6 19h5M8.5 15v4" strokeLinecap="round" />
          <rect x="17" y="8" width="5" height="11" rx="1" />
          <path d="M19 16h1" strokeLinecap="round" />
        </svg>
      );
    case 'brand-identity-design':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <polygon points="12 2 21 7.5 21 16.5 12 22 3 16.5 3 7.5" strokeLinejoin="round" />
          <circle cx="12" cy="12" r="3.25" />
          <path d="M12 2v6.75M12 15.25V22M3 7.5l6 3.5M15 13l6 3.5" strokeLinecap="round" />
        </svg>
      );
    case 'ui-ux-design':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2.5" />
          <rect x="6" y="6" width="5" height="4" rx="1" />
          <rect x="13" y="6" width="5" height="4" rx="1" />
          <rect x="6" y="13" width="12" height="5" rx="1" />
        </svg>
      );
    case 'full-stack-engineering':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" strokeLinejoin="round" />
          <polyline points="2 12 12 17 22 12" strokeLinejoin="round" />
          <polyline points="2 17 12 22 22 17" strokeLinejoin="round" />
        </svg>
      );
    case 'web-development':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8 6 2 12 8 18" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="14" y1="4" x2="10" y2="20" strokeLinecap="round" />
        </svg>
      );
    case 'creative-technology':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" strokeLinecap="round" />
        </svg>
      );
    case 'ai-digital-experiences':
      return (
        <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="1.75" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <circle cx="18" cy="12" r="2.5" />
          <path d="M8.2 7.2L15.8 11M8.2 16.8L15.8 13" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function CapabilitiesSection() {
  const [activeCapabilityId, setActiveCapabilityId] = useState<string | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'design' | 'engineering'>('all');
  const [selectedTechId, setSelectedTechId] = useState<string>('react');

  const activeCapability = CAPABILITIES.find((c) => c.id === activeCapabilityId) || null;
  const selectedTech =
    CANDIDATE_TECHNOLOGIES.find((t) => t.id === selectedTechId) || CANDIDATE_TECHNOLOGIES[0];

  const displayedCapabilities =
    categoryFilter === 'all'
      ? CAPABILITIES
      : CAPABILITIES.filter((c) => c.category === categoryFilter);

  const handleCapabilityToggle = (id: string) => {
    if (activeCapabilityId === id) {
      setActiveCapabilityId(null);
    } else {
      setActiveCapabilityId(id);
      const cap = CAPABILITIES.find((c) => c.id === id);
      if (cap) {
        if (categoryFilter !== 'all' && cap.category !== categoryFilter) {
          setCategoryFilter('all');
        }
        if (cap.associatedTechIds.length > 0) {
          setSelectedTechId(cap.associatedTechIds[0]);
        }
      }
    }
  };

  return (
    <section
      id="capabilities"
      aria-label="Capabilities and Technology Experience"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-slate-200/80 dark:border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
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
                01 · WHAT I DO &amp; CAPABILITIES
              </Label>
            </div>
            
            <ScrollReveal as="h2" textClassName="text-slate-900 dark:text-white uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans block">
              WHAT I DO
            </ScrollReveal>
            
            <ScrollReveal as="p" textClassName="text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-base sm:text-lg block">
              Design services, full-stack software engineering, and the technical toolchain used to craft resilient digital products.
            </ScrollReveal>
          </div>

          {/* Quick Explanatory Filter Indicator */}
          <div className="flex items-center gap-2 self-start lg:self-end text-xs text-slate-500 dark:text-slate-400">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1A56DB] dark:bg-[#60A5FA]" />
            <span>Select any service to inspect key areas and highlighted tools</span>
          </div>
        </div>

        {/* LAYER 1: WHAT I DO (Capabilities Grid) */}
        <div className="space-y-4 mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-slate-200 dark:bg-white/[0.1] text-slate-900 dark:text-white border-slate-300 dark:border-white/[0.25] shadow-xs'
                    : 'bg-white dark:bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/[0.06] hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.14]'
                }`}
              >
                All Services ({CAPABILITIES.length})
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('design')}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer ${
                  categoryFilter === 'design'
                    ? 'bg-blue-50 dark:bg-[#1A56DB]/25 text-blue-700 dark:text-[#93C5FD] border-blue-300 dark:border-[#3B82F6]/50 shadow-xs font-semibold'
                    : 'bg-white dark:bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/[0.06] hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.14]'
                }`}
              >
                Design Services (4)
              </button>
              <button
                type="button"
                onClick={() => setCategoryFilter('engineering')}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all cursor-pointer ${
                  categoryFilter === 'engineering'
                    ? 'bg-blue-50 dark:bg-[#1A56DB]/25 text-blue-700 dark:text-[#93C5FD] border-blue-300 dark:border-[#3B82F6]/50 shadow-xs font-semibold'
                    : 'bg-white dark:bg-transparent text-slate-600 dark:text-slate-400 border-slate-200 dark:border-white/[0.06] hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-white/[0.14]'
                }`}
              >
                Engineering &amp; Systems (4)
              </button>
            </div>

            {activeCapabilityId && (
              <button
                onClick={() => setActiveCapabilityId(null)}
                className="text-xs text-[#1A56DB] dark:text-[#60A5FA] hover:underline transition-colors cursor-pointer self-start sm:self-auto"
              >
                Clear Filter (View All Tools)
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {displayedCapabilities.map((cap) => {
              const isActive = activeCapabilityId === cap.id;
              return (
                <HoloCard
                  key={cap.id}
                  preset="shards"
                  intensity={isActive ? 0.75 : 0.45}
                  glare={0.35}
                  tiltMax={8}
                  hoverScale={1.02}
                  shadow={false}
                  radius={12}
                  className="w-full h-full"
                >
                  <button
                    type="button"
                    onClick={() => handleCapabilityToggle(cap.id)}
                    aria-pressed={isActive}
                    className={`group w-full h-full text-left p-4 sm:p-5 rounded-xl transition-all duration-200 cursor-pointer border flex flex-col justify-between min-h-[185px] shadow-sm ${
                      isActive
                        ? 'bg-blue-50/90 dark:bg-[#151D2C] border-blue-500/60 dark:border-blue-500/60 shadow-md ring-1 ring-blue-500/40'
                        : 'bg-white/95 dark:bg-[#101522]/95 hover:bg-slate-50 dark:hover:bg-[#141C2B] border-slate-200 dark:border-white/[0.07] hover:border-slate-300 dark:hover:border-white/[0.18]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                              isActive
                                ? 'bg-[#1A56DB] text-white'
                                : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 group-hover:text-white group-hover:bg-[#1A56DB]'
                            }`}
                          >
                            {renderCapabilityIcon(cap.id)}
                          </span>
                          <span className="text-[10px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                            {cap.category === 'design' ? 'Design' : 'Engineering'}
                          </span>
                        </div>
                        <span
                          className={`w-2 h-2 rounded-full transition-all duration-200 ${
                            isActive
                              ? 'bg-[#1A56DB] dark:bg-[#60A5FA] shadow-[0_0_6px_rgba(26,86,219,0.6)]'
                              : 'bg-slate-300 dark:bg-slate-700'
                          }`}
                        />
                      </div>
                      <h3 className="font-sans font-bold text-sm sm:text-base text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-[#1A56DB] dark:group-hover:text-white transition-colors">
                        {cap.name}
                      </h3>
                      <p className="font-sans text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                        {cap.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>{cap.associatedTechIds.length} Tools</span>
                      <span className="text-[#1A56DB] dark:text-[#60A5FA] group-hover:translate-x-0.5 transition-transform duration-200 font-medium">
                        {isActive ? 'Deselect' : 'Inspect →'}
                      </span>
                    </div>
                  </button>
                </HoloCard>
              );
            })}
          </div>

          {/* Active Capability Contextual Detail Panel */}
          {activeCapability && (
            <div className="mt-6 p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-[#0E1420]/95 border border-slate-300 dark:border-[#3B82F6]/30 shadow-lg dark:shadow-xl transition-all duration-200">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/[0.08]">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-[#1A56DB] text-white flex items-center justify-center shrink-0">
                      {renderCapabilityIcon(activeCapability.id)}
                    </span>
                    <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#1A56DB] dark:text-[#60A5FA]">
                      {activeCapability.category === 'design' ? 'Design Service' : 'Engineering Capability'}
                    </span>
                  </div>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                    {activeCapability.name}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                    {activeCapability.description}
                  </p>
                </div>

                <div className="self-start md:self-auto shrink-0 flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    {activeCapability.associatedTechIds.length} Tools Highlighted
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveCapabilityId(null)}
                    className="text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1 rounded-md bg-slate-200/80 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.12] transition-colors cursor-pointer"
                  >
                    Close ×
                  </button>
                </div>
              </div>

              <div className="pt-4 space-y-2">
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 block">
                  Key Areas &amp; Deliverables
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeCapability.focusAreas.map((area) => (
                    <span
                      key={area}
                      className="px-2.5 py-1 rounded-md text-xs bg-white dark:bg-white/[0.04] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-white/[0.08]"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* DESIGN TOOLS & WORKFLOW SUBSECTION */}
        <div id="design-tools" className="mb-16 pt-12 border-t border-slate-200 dark:border-white/[0.08] space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
                <span className="text-[11px] font-mono font-bold tracking-[0.14em] text-[#1A56DB] dark:text-[#60A5FA] uppercase">
                  CREATIVE WORKFLOW &amp; TOOLS
                </span>
              </div>
              
              <ScrollReveal as="h3" textClassName="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight block">
                Design Tools &amp; Workflow
              </ScrollReveal>
              
              <ScrollReveal as="p" textClassName="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-w-xl block">
                Every design starts with an idea. I use a combination of creative tools and visual research to develop concepts, explore different directions, and bring designs to life.
              </ScrollReveal>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 self-start lg:self-end">
              <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300 font-mono text-[11px]">
                {DESIGN_TOOLS.length} Confirmed Design Tools
              </span>
            </div>
          </div>

          {/* Categorized Tools Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Category: Graphic Design (CorelDRAW, Canva, Adobe Photoshop) */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-800 dark:text-slate-300">
                    Graphic Design
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {DESIGN_TOOLS.filter((t) => t.category === 'Graphic Design').length} Tools
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {DESIGN_TOOLS.filter((t) => t.category === 'Graphic Design').map((tool) => (
                  <div
                    key={tool.id}
                    className="group relative p-4.5 rounded-xl bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.2] hover:bg-slate-50/80 dark:hover:bg-[#141C2B] transition-all duration-300 motion-spring flex flex-col justify-between hover:-translate-y-0.5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 group-hover:text-white group-hover:bg-[#1A56DB] flex items-center justify-center transition-all duration-300 motion-spring shadow-xs">
                          <svg
                            className="w-5 h-5 fill-current"
                            viewBox={tool.viewBox || '0 0 24 24'}
                            aria-hidden="true"
                          >
                            <path fillRule="evenodd" clipRule="evenodd" d={tool.svgPath} />
                          </svg>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-300 uppercase tracking-wider border border-slate-200 dark:border-white/[0.06]">
                          {tool.badge}
                        </span>
                      </div>

                      <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white tracking-tight">
                        {tool.name}
                      </h4>
                      <span className="text-[11px] font-mono text-[#1A56DB] dark:text-[#60A5FA] block mt-0.5 mb-1.5">
                        {tool.roleNote}
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        {tool.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/[0.05] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      <span>Confirmed Tool</span>
                      <span className="text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Active Workflow
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category: UI/UX & Web Design (Figma) */}
            <div className="lg:col-span-3 space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-800 dark:text-slate-300">
                    UI/UX &amp; Web
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {DESIGN_TOOLS.filter((t) => t.category === 'UI/UX & Web Design').length} Tool
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {DESIGN_TOOLS.filter((t) => t.category === 'UI/UX & Web Design').map((tool) => (
                  <div
                    key={tool.id}
                    className="group relative p-4.5 rounded-xl bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.08] hover:border-purple-400/50 hover:bg-slate-50/80 dark:hover:bg-[#141C2B] transition-all duration-300 motion-spring flex flex-col justify-between hover:-translate-y-0.5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 group-hover:text-white group-hover:bg-[#A259FF] flex items-center justify-center transition-all duration-300 motion-spring shadow-xs">
                          <svg
                            className="w-5 h-5 fill-current"
                            viewBox={tool.viewBox || '0 0 24 24'}
                            aria-hidden="true"
                          >
                            <path fillRule="evenodd" clipRule="evenodd" d={tool.svgPath} />
                          </svg>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 uppercase tracking-wider border border-purple-200 dark:border-purple-800/40">
                          {tool.badge}
                        </span>
                      </div>

                      <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white tracking-tight">
                        {tool.name}
                      </h4>
                      <span className="text-[11px] font-mono text-purple-600 dark:text-purple-300 block mt-0.5 mb-1.5">
                        {tool.roleNote}
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        {tool.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/[0.05] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      <span>Interactive UI</span>
                      <span className="text-purple-600 dark:text-purple-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                        Design Systems
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category: Research & Inspiration (Pinterest, Behance, Dribbble) */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200 dark:border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                  <span className="text-xs font-semibold tracking-wider uppercase text-slate-800 dark:text-slate-300">
                    Research &amp; Inspiration
                  </span>
                </div>
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {DESIGN_TOOLS.filter((t) => t.category === 'Research & Inspiration').length} Platforms
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {DESIGN_TOOLS.filter((t) => t.category === 'Research & Inspiration').map((tool) => (
                  <div
                    key={tool.id}
                    className="group relative p-4.5 rounded-xl bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.08] hover:border-amber-400/40 hover:bg-slate-50/80 dark:hover:bg-[#141C2B] transition-all duration-300 motion-spring flex flex-col justify-between hover:-translate-y-0.5 shadow-sm"
                  >
                    <div>
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 group-hover:text-white group-hover:bg-[#E60023] flex items-center justify-center transition-all duration-300 motion-spring shadow-xs">
                          <svg
                            className="w-5 h-5 fill-current"
                            viewBox={tool.viewBox || '0 0 24 24'}
                            aria-hidden="true"
                          >
                            <path fillRule="evenodd" clipRule="evenodd" d={tool.svgPath} />
                          </svg>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-amber-300 uppercase tracking-wider border border-amber-200 dark:border-amber-400/20">
                          {tool.badge}
                        </span>
                      </div>

                      <h4 className="font-sans font-bold text-base text-slate-900 dark:text-white tracking-tight">
                        {tool.name}
                      </h4>
                      <span className="text-[11px] font-mono text-amber-600 dark:text-amber-300/90 block mt-0.5 mb-1.5">
                        {tool.roleNote}
                      </span>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                        {tool.description}
                      </p>
                    </div>

                    <div className="mt-3.5 pt-2.5 border-t border-slate-100 dark:border-white/[0.05] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      <span>Research Platform</span>
                      <span className="text-amber-600 dark:text-amber-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                        Visual Discovery
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* LAYER 2: WHAT TECHNOLOGIES I WORK WITH (Technology Matrix) */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-700 dark:text-slate-300 block">
                Technical Stack &amp; Core Tools
              </span>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                {activeCapability
                  ? `Tools and technologies used in: ${activeCapability.name}`
                  : 'Core technologies used across development, design, and deployment.'}
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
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
                      ? 'bg-blue-50 dark:bg-[#162032] border-blue-500/80 dark:border-[#3B82F6]/70 shadow-[0_6px_20px_rgba(26,86,219,0.25)] ring-1 ring-blue-500/40 scale-[1.02]'
                      : isAssociated
                      ? 'bg-white dark:bg-[#0E1420]/80 hover:bg-slate-50 dark:hover:bg-[#131B2A] border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/[0.22] shadow-xs'
                      : 'bg-slate-50/50 dark:bg-[#0A0E16]/40 border-slate-200/60 dark:border-white/[0.04] opacity-35 hover:opacity-85'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    {/* Consistent High-Precision SVG Logo Container */}
                    <div
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all duration-300 motion-spring ${
                        isSelected
                          ? 'bg-[#1A56DB] text-white shadow-[0_0_16px_rgba(26,86,219,0.5)] scale-105'
                          : 'bg-slate-100 dark:bg-white/[0.05] text-slate-700 dark:text-slate-200 group-hover:text-white group-hover:bg-[#1A56DB] group-hover:scale-105'
                      }`}
                    >
                      <svg
                        className="w-5 h-5 fill-current transition-transform duration-200"
                        viewBox={tech.viewBox || '0 0 24 24'}
                        aria-hidden="true"
                      >
                        <path fillRule="evenodd" clipRule="evenodd" d={tech.svgPath} />
                      </svg>
                    </div>

                    <span className="text-[10px] font-mono text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 uppercase transition-colors">
                      {tech.symbol}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="font-sans font-semibold text-xs sm:text-sm text-slate-900 dark:text-slate-100 block group-hover:text-[#1A56DB] dark:group-hover:text-white truncate transition-colors">
                      {tech.name}
                    </span>
                    <span className="font-sans text-[11px] text-slate-500 dark:text-slate-400 block truncate mt-0.5">
                      {tech.category}
                    </span>
                  </div>

                  {/* Active Indicator Pip */}
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#1A56DB] dark:bg-[#60A5FA] shadow-[0_0_8px_rgba(26,86,219,0.8)]" />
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
              className="p-5 sm:p-7 border border-slate-200 dark:border-white/[0.12] bg-white dark:bg-[#0E1420]/90 shadow-xl transition-all duration-300 animate-reveal-up"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* Tech Profile Summary */}
                <div className="lg:col-span-4 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#1A56DB] text-white flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(26,86,219,0.35)] motion-spring">
                    <svg
                      className="w-6 h-6 fill-current"
                      viewBox={selectedTech.viewBox || '0 0 24 24'}
                      aria-hidden="true"
                    >
                      <path fillRule="evenodd" clipRule="evenodd" d={selectedTech.svgPath} />
                    </svg>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-sans font-bold text-base sm:text-lg text-slate-900 dark:text-white">
                        {selectedTech.name}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.08] text-slate-700 dark:text-slate-300 uppercase border border-slate-200 dark:border-white/[0.06]">
                        {selectedTech.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {selectedTech.description}
                    </p>
                  </div>
                </div>

                {/* Associated Disciplines */}
                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-slate-200 dark:lg:border-white/[0.08] lg:pl-6">
                  <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-slate-500 dark:text-slate-400 block">
                    Supported Capabilities
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {CAPABILITIES.filter((c) => c.associatedTechIds.includes(selectedTech.id)).map(
                      (cap) => (
                        <button
                          key={cap.id}
                          onClick={() => setActiveCapabilityId(cap.id)}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-white/[0.06] hover:bg-blue-50 dark:hover:bg-[#1A56DB]/30 text-slate-700 dark:text-slate-200 hover:text-blue-700 dark:hover:text-white border border-slate-200 dark:border-white/[0.08] hover:border-blue-300 dark:hover:border-white/[0.2] hover:-translate-y-0.5 motion-spring transition-all cursor-pointer text-left"
                        >
                          {cap.name}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Project Connection Structure */}
                <div className="lg:col-span-4 space-y-2 lg:border-l lg:border-slate-200 dark:lg:border-white/[0.08] lg:pl-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-slate-500 dark:text-slate-400 block">
                      Live Project Integration
                    </span>
                    <a
                      href="#work"
                      className="group/link inline-flex items-center gap-1 text-[10px] text-[#1A56DB] dark:text-[#60A5FA] hover:underline transition-colors"
                    >
                      <span>View Exhibition</span>
                      <span className="inline-block transition-transform duration-200 group-hover/link:translate-y-0.5">↓</span>
                    </a>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Explore live completed production builds (<span className="text-slate-900 dark:text-slate-300 font-medium">Phynie's Kitchen</span>,{' '}
                    <span className="text-slate-900 dark:text-slate-300 font-medium">Art Gallery</span>,{' '}
                    <span className="text-slate-900 dark:text-slate-300 font-medium">VisionContext AI</span>,{' '}
                    <span className="text-slate-900 dark:text-slate-300 font-medium">Eden Bible</span>) in the Work showcase below.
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
