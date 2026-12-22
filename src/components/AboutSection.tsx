import React, { useState } from 'react';
import { personalProfile } from '../data/portfolio';
import { GlassSurface } from './GlassSurface';
import { Display, Heading, Body, Label } from './Typography';
import { ScrollReveal } from './ui/ScrollReveal';
import { HoloCard } from './ui/HoloCard';

type DisciplineId = 'convergence' | 'code' | 'design' | 'ai';

interface DisciplineDetail {
  id: DisciplineId;
  title: string;
  role: string;
  pillar: string;
  focus: string;
  howIThink: string;
  connections: string[];
}

const DISCIPLINE_DATA: Record<DisciplineId, DisciplineDetail> = {
  convergence: {
    id: 'convergence',
    title: 'The Triad Convergence',
    role: 'Full-Stack Software Engineer · Digital Designer · Creative Technologist',
    pillar: 'Technical Precision × Creative Vision × Artificial Intelligence',
    focus:
      'Designing and building end-to-end digital experiences operating seamlessly at the intersection of code, aesthetics, and machine intelligence.',
    howIThink:
      'Eliminating the boundary between engineering rigor and aesthetic discipline to deliver scalable, visually captivating solutions tailored for impact.',
    connections: [
      'Code provides foundational reliability & high performance',
      'Design ensures aesthetic dignity & refined user experience',
      'AI unlocks intelligent workflows & modern capabilities',
    ],
  },
  code: {
    id: 'code',
    title: 'Code & Architecture',
    role: 'Full-Stack Software Engineer',
    pillar: 'Technical Precision & Scalability',
    focus:
      'Architecting dynamic web platforms, engineering full-stack mobile applications, and implementing high-performance systems.',
    howIThink:
      'Constructing reliable, production-grade architectures where clean code standards and scalable infrastructure support long-term stability.',
    connections: [
      'Gives structural reality to creative design visions',
      'Integrates AI models into stable, responsive pipelines',
      'Guarantees speed, accessibility, and robust execution',
    ],
  },
  design: {
    id: 'design',
    title: 'Design & Aesthetics',
    role: 'Digital Designer',
    pillar: 'Typography, Balance & Visual Restraint',
    focus:
      'Crafting refined dark-mode UI systems, responsive mobile interfaces, and clean visual brand identities.',
    howIThink:
      'Applying intentional typographic hierarchy, balanced contrast, and calm spatial layout so interfaces feel polished and intuitive.',
    connections: [
      'Translates complex ideas into intuitive visual interactions',
      'Establishes a dignified, cohesive visual identity',
      'Humanizes technical tools through clear presentation',
    ],
  },
  ai: {
    id: 'ai',
    title: 'Artificial Intelligence',
    role: 'Creative Technologist',
    pillar: 'Applied AI & Practical Integration',
    focus:
      'Designing and building functional AI-integrated tools that solve real problems.',
    howIThink:
      'Treating machine intelligence as a practical amplifier within the software stack to provide real utility.',
    connections: [
      'Enhances web applications with contextual image and text capabilities',
      'Combines generative tooling with dependable production code',
      'Keeps user agency front and center',
    ],
  },
};

export function AboutSection() {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineId>('convergence');
  const portraitSources = Array.from(
    new Set(
      [
        personalProfile.portrait.webpSrc,
        personalProfile.portrait.src,
        personalProfile.portrait.pngSrc,
        personalProfile.portrait.localSrc,
        personalProfile.portrait.cloudSrc,
      ].filter((value): value is string => Boolean(value && value.trim()))
    )
  );
  const [portraitIndex, setPortraitIndex] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handlePortraitError = () => {
    if (portraitIndex < portraitSources.length - 1) {
      setPortraitIndex((prev) => prev + 1);
    } else {
      setPortraitFailed(true);
    }
  };

  const currentDetail = DISCIPLINE_DATA[activeDiscipline];

  return (
    <section
      id="about"
      aria-label="About Seyon Tovisode — Personal Identity & Philosophy"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-slate-200/80 dark:border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Background Architectural Canvas Accents (Controlled, non-neon with ambient breathing) */}
      <div
        className="pointer-events-none absolute top-1/4 left-1/4 w-[460px] h-[460px] rounded-full bg-[#1A56DB]/[0.04] blur-[160px] animate-ambient-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-[#3B82F6]/[0.035] blur-[150px] animate-ambient-breathe-delayed"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 space-y-16 sm:space-y-24">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200/80 dark:border-white/[0.06]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              <Label size="sm" accent className="tracking-[0.14em]">
                03 · ABOUT
              </Label>
            </div>

            <ScrollReveal as="h2" textClassName="text-slate-900 dark:text-white uppercase tracking-tight text-3xl sm:text-4xl lg:text-5xl font-extrabold font-sans block">
              ABOUT
            </ScrollReveal>

            <ScrollReveal as="p" textClassName="text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed text-base sm:text-lg block">
              Background, engineering craft, and the principles that shape how I design and build software.
            </ScrollReveal>
          </div>

          <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300">
              Engineering &amp; Design
            </span>
          </div>
        </div>

        {/* Primary Editorial Grid: Portrait & Authoritative Biography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Column 1: Authentic Portrait Asset & Personal Framing */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start space-y-5">
            <div className="w-full max-w-md lg:max-w-none">
              
              {/* Dignified Static Editorial Portrait Framing */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#0A0E16] border border-slate-300/80 dark:border-white/[0.12] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)]">
                <div
                  id="about-portrait-anchor"
                  className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] w-full overflow-hidden opacity-100"
                >
                  {!portraitFailed && portraitSources[portraitIndex] ? (
                    <img
                      src={portraitSources[portraitIndex]}
                      alt={personalProfile.portrait.alt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={handlePortraitError}
                      className="w-full h-full object-cover object-top opacity-100 block"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-200 dark:bg-[#131B2A]">
                      <div className="w-16 h-16 rounded-full bg-white/80 dark:bg-white/[0.05] border border-slate-300 dark:border-white/[0.1] flex items-center justify-center mb-3 text-slate-500 dark:text-slate-400">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{personalProfile.name}</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">Personal Portrait</span>
                    </div>
                  )}

                  {/* Restrained subtle dark gradient vignette at the base */}
                  <div
                    className="absolute inset-0 pointer-events-none bg-gradient-to-t from-slate-900/60 dark:from-[#0B0F17]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  {/* Hairline inner border */}
                  <div
                    className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-black/10 dark:ring-white/[0.08]"
                    aria-hidden="true"
                  />
                </div>

                {/* Sub-Portrait Meta Banner */}
                <div className="p-4 sm:p-5 bg-white/90 dark:bg-[#0E1420]/80 border-t border-slate-200 dark:border-white/[0.08] backdrop-blur-md space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-sans font-bold text-sm text-slate-900 dark:text-slate-100 uppercase tracking-wider">
                      {personalProfile.name}
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      AVAILABLE
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {personalProfile.professionalTitles.map((title, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] text-slate-700 dark:text-slate-300"
                      >
                        {title}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Alignment Note */}
            <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
              Seyon Tovisode · Personal Portfolio
            </p>
          </div>

          {/* Column 2: Biography & Thoughts */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Background & Focus Card */}
            <HoloCard
              preset="cosmos"
              intensity={0.4}
              tiltMax={5}
              shadow={false}
              radius={14}
              className="w-full"
            >
              <GlassSurface
                variant="elevated"
                rounded="xl"
                className="p-6 sm:p-8 space-y-4 border border-slate-200 dark:border-white/[0.08]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
                    <span className="text-xs font-semibold tracking-wider text-[#1A56DB] dark:text-[#60A5FA] uppercase">
                      Background &amp; Focus
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                    Profile
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-sans">
                  {personalProfile.aboutMe.paragraph1}
                </p>
              </GlassSurface>
            </HoloCard>

            {/* Perspective & Craft Card */}
            <HoloCard
              preset="gold"
              intensity={0.4}
              tiltMax={5}
              shadow={false}
              radius={14}
              className="w-full"
            >
              <GlassSurface
                variant="base"
                rounded="xl"
                className="p-6 sm:p-8 space-y-4 border border-slate-200 dark:border-white/[0.07]"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" />
                    <span className="text-xs font-semibold tracking-wider text-slate-700 dark:text-slate-300 uppercase">
                      Perspective &amp; Craft
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase">
                    Approach
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                  {personalProfile.aboutMe.paragraph2}
                </p>
              </GlassSurface>
            </HoloCard>

            {/* Core Work Areas */}
            <div className="space-y-3 pt-2">
              <span className="text-xs font-semibold tracking-wider text-slate-500 dark:text-slate-400 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                Core Work Areas
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.06] shadow-xs flex items-start gap-3">
                  <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">01</span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                      Web Applications
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Fast, responsive web applications built with clean architecture and solid state management.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.06] shadow-xs flex items-start gap-3">
                  <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">02</span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                      Mobile &amp; Responsive UI
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Interfaces that feel natural on handheld screens with smooth touch feedback.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.06] shadow-xs flex items-start gap-3">
                  <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">03</span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                      Dark-Mode UI Systems
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Restrained dark palettes, high typographic contrast, and consistent spatial rhythm.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.06] shadow-xs flex items-start gap-3">
                  <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">04</span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                      Visual Brand Identity
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Clear brand insignias, design guidelines, and cohesive visual presence.
                    </p>
                  </div>
                </div>

                <div className="sm:col-span-2 p-3.5 rounded-lg bg-white dark:bg-[#101522] border border-slate-200 dark:border-white/[0.06] shadow-xs flex items-start gap-3">
                  <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold mt-0.5">05</span>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
                      Applied AI Integrations
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Connecting models and intelligent pipelines directly into useful web workflows.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* WHAT I COMBINE: Restrained Exploratory Triad Interaction */}
        <div className="pt-6 border-t border-slate-200/80 dark:border-white/[0.06] space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
                <Label size="sm" accent className="tracking-[0.14em]">
                  DISCIPLINES &amp; CRAFT
                </Label>
              </div>
              <Heading size="md" className="text-slate-900 dark:text-white">
                The Convergence of Code, Design &amp; Artificial Intelligence
              </Heading>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Interact with the three core disciplines to explore how each informs the others within my work.
              </p>
            </div>

            {/* Exploratory Mode Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#0E1420] p-1.5 rounded-xl border border-slate-200 dark:border-white/[0.08] self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveDiscipline('convergence')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 motion-spring cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                  activeDiscipline === 'convergence'
                    ? 'bg-[#1A56DB] text-white shadow-[0_4px_16px_rgba(26,86,219,0.4)]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.04]'
                }`}
              >
                THE CONVERGENCE
              </button>

              <button
                type="button"
                onClick={() => setActiveDiscipline('code')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 motion-spring cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                  activeDiscipline === 'code'
                    ? 'bg-[#1A56DB] text-white shadow-[0_4px_16px_rgba(26,86,219,0.4)]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.04]'
                }`}
              >
                CODE
              </button>

              <button
                type="button"
                onClick={() => setActiveDiscipline('design')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 motion-spring cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                  activeDiscipline === 'design'
                    ? 'bg-[#1A56DB] text-white shadow-[0_4px_16px_rgba(26,86,219,0.4)]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.04]'
                }`}
              >
                DESIGN
              </button>

              <button
                type="button"
                onClick={() => setActiveDiscipline('ai')}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all duration-200 motion-spring cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                  activeDiscipline === 'ai'
                    ? 'bg-[#1A56DB] text-white shadow-[0_4px_16px_rgba(26,86,219,0.4)]'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/80 dark:hover:bg-white/[0.04]'
                }`}
              >
                AI
              </button>
            </div>
          </div>

          {/* Interactive Convergence Matrix Card */}
          <GlassSurface
            variant="elevated"
            rounded="2xl"
            className="p-6 sm:p-10 border border-slate-200 dark:border-white/[0.1] relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Visual Intersection Geometric Diagram */}
              <div className="lg:col-span-5 flex flex-col items-center justify-center p-4">
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
                  
                  {/* Outer Orbit Guide Ring */}
                  <svg className="w-full h-full" viewBox="0 0 280 280" role="img" aria-label="Triad Convergence diagram showing Code, Design, and AI">
                    <circle
                      cx="140"
                      cy="140"
                      r="120"
                      className="fill-none stroke-slate-300 dark:stroke-white/[0.12]"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />

                    {/* Connecting triangle lines */}
                    <polygon
                      points="140,55 60,195 220,195"
                      className={`transition-all duration-500 fill-none ${
                        activeDiscipline === 'convergence'
                          ? 'stroke-[#1A56DB] dark:stroke-[#60A5FA] stroke-[2]'
                          : 'stroke-slate-300 dark:stroke-white/[0.18]'
                      }`}
                      strokeWidth="1.5"
                    />

                    {/* Node 1: CODE (Top) */}
                    <g
                      className="cursor-pointer group"
                      onClick={() => setActiveDiscipline('code')}
                    >
                      <circle
                        cx="140"
                        cy="55"
                        r={activeDiscipline === 'code' ? '34' : '28'}
                        className={`transition-all duration-300 motion-spring ${
                          activeDiscipline === 'code'
                            ? 'fill-[#1A56DB]/15 dark:fill-[#1A56DB]/40 stroke-[#1A56DB] dark:stroke-[#60A5FA] stroke-[2]'
                            : activeDiscipline === 'convergence'
                            ? 'fill-white dark:fill-[#0E1420] stroke-[#1A56DB]/60 dark:stroke-[#60A5FA]/60 stroke-[1.5]'
                            : 'fill-slate-100 dark:fill-[#0B0F17] stroke-slate-300 dark:stroke-white/[0.2] stroke-[1] group-hover:stroke-slate-500 dark:group-hover:stroke-white/[0.45]'
                        }`}
                      />
                      <text
                        x="140"
                        y="59"
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold uppercase transition-colors ${
                          activeDiscipline === 'code' || activeDiscipline === 'convergence'
                            ? 'fill-[#1A56DB] dark:fill-white'
                            : 'fill-slate-600 dark:fill-slate-300 group-hover:fill-slate-900 dark:group-hover:fill-white'
                        }`}
                      >
                        CODE
                      </text>
                    </g>

                    {/* Node 2: DESIGN (Bottom Left) */}
                    <g
                      className="cursor-pointer group"
                      onClick={() => setActiveDiscipline('design')}
                    >
                      <circle
                        cx="60"
                        cy="195"
                        r={activeDiscipline === 'design' ? '34' : '28'}
                        className={`transition-all duration-300 motion-spring ${
                          activeDiscipline === 'design'
                            ? 'fill-[#1A56DB]/15 dark:fill-[#1A56DB]/40 stroke-[#1A56DB] dark:stroke-[#60A5FA] stroke-[2]'
                            : activeDiscipline === 'convergence'
                            ? 'fill-white dark:fill-[#0E1420] stroke-[#1A56DB]/60 dark:stroke-[#60A5FA]/60 stroke-[1.5]'
                            : 'fill-slate-100 dark:fill-[#0B0F17] stroke-slate-300 dark:stroke-white/[0.2] stroke-[1] group-hover:stroke-slate-500 dark:group-hover:stroke-white/[0.45]'
                        }`}
                      />
                      <text
                        x="60"
                        y="199"
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold uppercase transition-colors ${
                          activeDiscipline === 'design' || activeDiscipline === 'convergence'
                            ? 'fill-[#1A56DB] dark:fill-white'
                            : 'fill-slate-600 dark:fill-slate-300 group-hover:fill-slate-900 dark:group-hover:fill-white'
                        }`}
                      >
                        DESIGN
                      </text>
                    </g>

                    {/* Node 3: AI (Bottom Right) */}
                    <g
                      className="cursor-pointer group"
                      onClick={() => setActiveDiscipline('ai')}
                    >
                      <circle
                        cx="220"
                        cy="195"
                        r={activeDiscipline === 'ai' ? '34' : '28'}
                        className={`transition-all duration-300 motion-spring ${
                          activeDiscipline === 'ai'
                            ? 'fill-[#1A56DB]/15 dark:fill-[#1A56DB]/40 stroke-[#1A56DB] dark:stroke-[#60A5FA] stroke-[2]'
                            : activeDiscipline === 'convergence'
                            ? 'fill-white dark:fill-[#0E1420] stroke-[#1A56DB]/60 dark:stroke-[#60A5FA]/60 stroke-[1.5]'
                            : 'fill-slate-100 dark:fill-[#0B0F17] stroke-slate-300 dark:stroke-white/[0.2] stroke-[1] group-hover:stroke-slate-500 dark:group-hover:stroke-white/[0.45]'
                        }`}
                      />
                      <text
                        x="220"
                        y="199"
                        textAnchor="middle"
                        className={`text-[10px] font-mono font-bold uppercase transition-colors ${
                          activeDiscipline === 'ai' || activeDiscipline === 'convergence'
                            ? 'fill-[#1A56DB] dark:fill-white'
                            : 'fill-slate-600 dark:fill-slate-300 group-hover:fill-slate-900 dark:group-hover:fill-white'
                        }`}
                      >
                        AI
                      </text>
                    </g>

                    {/* Central Intersection Union (The Convergence Core) */}
                    <g
                      className="cursor-pointer group"
                      onClick={() => setActiveDiscipline('convergence')}
                    >
                      <circle
                        cx="140"
                        cy="148"
                        r={activeDiscipline === 'convergence' ? '32' : '24'}
                        className={`transition-all duration-300 motion-spring ${
                          activeDiscipline === 'convergence'
                            ? 'fill-[#1A56DB] dark:fill-[#1A56DB]/70 stroke-[#1A56DB] dark:stroke-[#60A5FA] stroke-[2]'
                            : 'fill-white dark:fill-[#0B0F17] stroke-slate-400 dark:stroke-white/[0.25] stroke-[1] group-hover:stroke-slate-600 dark:group-hover:stroke-white/[0.45]'
                        }`}
                      />
                      <text
                        x="140"
                        y="152"
                        textAnchor="middle"
                        className={`text-[9px] font-mono font-bold uppercase transition-colors ${
                          activeDiscipline === 'convergence'
                            ? 'fill-white'
                            : 'fill-slate-800 dark:fill-white'
                        }`}
                      >
                        CORE
                      </text>
                    </g>
                  </svg>

                </div>

                <span className="text-[11px] font-mono text-slate-500 mt-2">
                  Select any node to view focus
                </span>
              </div>

              {/* Informational Output Lens for the Selected Discipline with smooth animated reveal */}
              <div key={currentDetail.id} className="lg:col-span-7 space-y-6 animate-reveal-up">
                
                <div className="space-y-1.5 pb-4 border-b border-slate-200 dark:border-white/[0.08]">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
                    <span className="text-xs font-mono font-semibold text-[#1A56DB] dark:text-[#60A5FA] uppercase tracking-wider">
                      {currentDetail.role}
                    </span>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {currentDetail.title}
                  </h3>

                  <p className="text-xs text-slate-500 dark:text-slate-400 tracking-wide">
                    {currentDetail.pillar}
                  </p>
                </div>

                {/* Focus Scope */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                    Primary Focus
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentDetail.focus}
                  </p>
                </div>

                {/* Synthesis Philosophy */}
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-300 uppercase tracking-wider">
                    Perspective &amp; Approach
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {currentDetail.howIThink}
                  </p>
                </div>

                {/* Triad Intersection Points */}
                <div className="space-y-2 pt-2">
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Key Principles
                  </h4>
                  <ul className="space-y-1.5">
                    {currentDetail.connections.map((point, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <span className="font-mono text-[#1A56DB] dark:text-[#60A5FA] font-bold">↳</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

            </div>
          </GlassSurface>

        </div>

      </div>
    </section>
  );
}
