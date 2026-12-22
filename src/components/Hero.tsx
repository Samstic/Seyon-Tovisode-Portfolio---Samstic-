import React, { useState, useEffect } from 'react';
import { personalProfile } from '../data/portfolio';
import { Button } from './Button';
import { ImageContainer } from './ImageContainer';
import { GlassSurface } from './GlassSurface';
import { Display, Heading, Body, Label } from './Typography';
import { ScrollReveal } from './ui/ScrollReveal';
import { HoloCard } from './ui/HoloCard';

interface HeroProps {
  onExploreClick: () => void;
  onContactClick: () => void;
}

export function Hero({ onExploreClick, onContactClick }: HeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Hero exit range: 0px to 600px
      const progress = Math.min(Math.max(scrollY / 600, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft graceful departure values
  const contentOpacity = Math.max(1 - scrollProgress * 1.1, 0.15);
  const contentTranslateY = scrollProgress * 32; // subtle downward drift as user scrolls
  const backgroundTranslateY = scrollProgress * 60; // parallax on atmospheric glows

  return (
    <section
      id="home"
      aria-label="Identity and Introduction"
      className="relative w-full pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 lg:pb-32 overflow-hidden scroll-mt-28"
    >
      {/* Controlled subtle ambient glow - restrained, disciplined dark obsidian background with gentle breathing and scroll depth */}
      <div
        className="pointer-events-none absolute top-12 left-1/4 w-[480px] h-[480px] rounded-full bg-[#1A56DB]/[0.08] blur-[140px] animate-ambient-breathe transform-gpu"
        style={{ transform: `translate3d(0, ${backgroundTranslateY * 0.5}px, 0)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-10 w-[400px] h-[400px] rounded-full bg-[#3B82F6]/[0.06] blur-[150px] animate-ambient-breathe-delayed transform-gpu"
        style={{ transform: `translate3d(0, ${-backgroundTranslateY * 0.3}px, 0)` }}
        aria-hidden="true"
      />

      <div
        className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 transition-all duration-100 ease-out transform-gpu"
        style={{
          opacity: contentOpacity,
          transform: `translate3d(0, ${contentTranslateY}px, 0)`,
        }}
      >
        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-center">
          
          {/* Column 1: Identity & Content (7 cols on desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 sm:space-y-8 order-2 lg:order-1">
            
            {/* Status & Availability - Clean unboxed text metadata */}
            <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 animate-reveal-up" style={{ animationDelay: '100ms' }}>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1A56DB] dark:bg-[#60A5FA] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1A56DB] dark:bg-[#60A5FA] shadow-[0_0_8px_rgba(26,86,219,0.8)] dark:shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
              </span>
              <Label size="sm" accent className="tracking-[0.1em]">
                {personalProfile.availabilityStatus}
              </Label>
            </div>

            {/* Core Identity & Authoritative Professional Positioning */}
            <div className="space-y-3 sm:space-y-4 animate-reveal-up" style={{ animationDelay: '200ms' }}>
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                <span>{personalProfile.professionalTitles[0]}</span>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">/</span>
                <span>{personalProfile.professionalTitles[1]}</span>
                <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">/</span>
                <span className="text-slate-800 dark:text-slate-200">{personalProfile.professionalTitles[2]}</span>
              </div>

              <Display size="xl" className="text-slate-900 dark:text-white uppercase tracking-tight">
                {personalProfile.brandName}
              </Display>

              <Heading size="md" className="text-slate-600 dark:text-[#94A3B8] font-normal leading-relaxed max-w-2xl">
                {personalProfile.primaryTitle}
              </Heading>
            </div>

            {/* Authoritative Introductory Statement (Exact User Copy - Paragraph 1) */}
            <div className="border-l-2 border-[#1A56DB] pl-4 sm:pl-5 py-1 animate-reveal-up" style={{ animationDelay: '300ms' }}>
              <ScrollReveal
                as="p"
                textClassName="text-slate-700 dark:text-slate-200 leading-relaxed max-w-xl text-base sm:text-lg block"
              >
                {personalProfile.aboutMe.paragraph1}
              </ScrollReveal>
            </div>

            {/* Primary & Secondary Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 animate-reveal-up" style={{ animationDelay: '400ms' }}>
              <Button
                variant="primary"
                size="lg"
                onClick={onExploreClick}
                rightIcon={
                  <svg
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                }
              >
                {personalProfile.primaryCta}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={onContactClick}
              >
                Get in Touch
              </Button>
            </div>

            {/* About Me Preview / Working Philosophy */}
            <div className="pt-2 animate-reveal-up" style={{ animationDelay: '500ms' }}>
              <HoloCard
                preset="cosmos"
                intensity={0.4}
                tiltMax={6}
                shadow={false}
                radius={12}
                className="w-full"
              >
                <GlassSurface
                  variant="subtle"
                  rounded="lg"
                  className="p-4 sm:p-5 border border-slate-200/90 dark:border-white/[0.06] bg-slate-100/90 dark:bg-[#0E131E]/80 hover:border-slate-300 dark:hover:border-white/[0.12] transition-all duration-200 shadow-sm"
                >
                  <div className="flex items-center gap-2 mb-2 text-slate-500 dark:text-slate-400">
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-700 dark:text-slate-300">
                      Working Philosophy
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {personalProfile.aboutMe.paragraph2}
                  </p>
                  <div className="mt-3 pt-2 border-t border-slate-200/80 dark:border-white/[0.04] flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Seyon Tovisode</span>
                    <a
                      href="#about"
                      className="hover:text-slate-900 dark:hover:text-slate-200 transition-colors cursor-pointer"
                    >
                      Read more in About ↳
                    </a>
                  </div>
                </GlassSurface>
              </HoloCard>
            </div>

            {/* Core Competencies Footnote (Unboxed clean metadata) */}
            <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="text-slate-700 dark:text-slate-300 font-medium">Focus:</span>
              <span>Full-Stack Web</span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              <span>Interface Design &amp; Typography</span>
              <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
              <span>Intelligent Systems</span>
            </div>

          </div>

          {/* Column 2: Prominent Real Personal Portrait (5 cols on desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2">
            <div className="w-full max-w-sm sm:max-w-md lg:max-w-none">
              
              {/* Static Editorial Image Container */}
              <div className="relative">
                <div id="hero-portrait-anchor" className="opacity-100">
                  <ImageContainer
                    src={personalProfile.portrait.src}
                    webpSrc={personalProfile.portrait.webpSrc}
                    fallbackSrc={personalProfile.portrait.pngSrc}
                    fallbackSrcs={[
                      personalProfile.portrait.localSrc,
                      personalProfile.portrait.cloudSrc || '',
                    ].filter(Boolean)}
                    alt={personalProfile.portrait.alt}
                    aspectRatio="tall"
                    enableTilt={false}
                    priority={true}
                    className="w-full"
                  />
                </div>

                {/* Editorial Caption Tag beneath portrait */}
                <div className="mt-3 px-1 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
                    <span className="font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px]">
                      {personalProfile.name}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 tracking-wide">
                    Personal Photograph
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
