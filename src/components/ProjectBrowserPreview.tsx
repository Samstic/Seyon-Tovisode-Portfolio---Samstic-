import React, { useState, useEffect } from 'react';
import { Project } from '../data/projects';

export interface ProjectBrowserPreviewProps {
  project: Project;
  onExpand?: () => void;
  className?: string;
  isExpandedState?: boolean;
}

export function ProjectBrowserPreview({
  project,
  onExpand,
  className = '',
  isExpandedState = false,
}: ProjectBrowserPreviewProps) {
  // Check prefers-reduced-motion for video autoplay
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  return (
    <div
      className={`relative rounded-xl overflow-hidden bg-slate-100 dark:bg-[#070A10] border border-slate-300 dark:border-white/[0.12] shadow-xl dark:shadow-2xl flex flex-col group transition-all duration-300 ${className}`}
    >
      {/* Subtle, Modern Browser Header Frame */}
      <div className="h-10 px-4 bg-slate-200/90 dark:bg-[#0E1420] border-b border-slate-300/80 dark:border-white/[0.08] flex items-center justify-between select-none">
        {/* Window Chrome Indicators */}
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>

        {/* Live Domain Bar with SSL Padlock */}
        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-white/80 dark:bg-white/[0.04] border border-slate-300 dark:border-white/[0.06] text-[11px] font-mono text-slate-700 dark:text-slate-300 max-w-[200px] sm:max-w-xs truncate shadow-2xs">
          <svg
            className="w-3 h-3 text-emerald-500 dark:text-emerald-400 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span className="truncate">{project.domain}</span>
        </div>

        {/* Top Controls: Direct External Link & Optional Expand */}
        <div className="flex items-center gap-2">
          {onExpand && !isExpandedState && (
            <button
              type="button"
              onClick={onExpand}
              aria-label={`Expand preview of ${project.title}`}
              className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-300/60 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.08] transition-colors cursor-pointer"
              title="Expand preview"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                />
              </svg>
            </button>
          )}

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live in new tab`}
            className="p-1 rounded text-slate-500 hover:text-slate-900 hover:bg-slate-300/60 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/[0.08] transition-colors"
            title="Open live site"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </div>

      {/* Viewport Canvas */}
      <div
        className={`relative w-full overflow-hidden bg-[#0A0E16] flex items-center justify-center ${
          isExpandedState ? 'aspect-[16/10] max-h-[70vh]' : 'aspect-[16/10]'
        }`}
      >
        {/* 1. Real Video Recording Asset (Future / Enabled when provided) */}
        {project.previewVideo ? (
          <video
            src={project.previewVideo}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            controls
            aria-label={`${project.title} screen demonstration`}
            className="w-full h-full object-cover"
          />
        ) : project.previewImage ? (
          /* 2. Real Screenshot Asset (Future / Enabled when provided) */
          <div className="relative w-full h-full">
            <img
              src={project.previewImage}
              alt={`${project.title} real production interface capture`}
              className="w-full h-full object-cover object-top"
            />
            {onExpand && !isExpandedState && (
              <button
                type="button"
                onClick={onExpand}
                className="absolute inset-0 w-full h-full bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center group cursor-pointer"
                aria-label="Click to enlarge real screenshot"
              >
                <span className="opacity-0 group-hover:opacity-100 px-3 py-1.5 rounded-lg bg-[#0B0F17]/90 text-white text-xs font-medium border border-white/[0.2] backdrop-blur-md shadow-xl transition-opacity">
                  Click to Expand Preview
                </span>
              </button>
            )}
          </div>
        ) : (
          /* 3. Clean, Intentional Placeholder State (Does NOT pretend to be a fake AI screenshot) */
          <div className="w-full h-full p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#0F1626] to-[#070A10] relative">
            {/* Architectural Watermark Number */}
            <div
              className="pointer-events-none absolute right-4 bottom-2 text-[120px] sm:text-[160px] font-sans font-black text-white/[0.02] select-none leading-none tracking-tighter"
              aria-hidden="true"
            >
              {project.number}
            </div>

            {/* Top Meta Tag & Platform Target */}
            <div className="flex items-center justify-between z-10">
              <span className="text-xs font-mono uppercase tracking-widest text-[#60A5FA]">
                Project Station {project.number}
              </span>
              <span className="px-2.5 py-0.5 rounded bg-white/[0.06] text-[10px] font-mono text-slate-300">
                {project.platform}
              </span>
            </div>

            {/* Center Content Focus */}
            <div className="space-y-3 z-10 my-auto text-center sm:text-left max-w-md">
              <div className="w-12 h-12 rounded-xl bg-[#131B2A] border border-white/[0.1] flex items-center justify-center text-[#60A5FA] mx-auto sm:mx-0 shadow-lg">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <h4 className="font-sans font-bold text-xl sm:text-2xl text-white tracking-tight">
                {project.title}
              </h4>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live Project Available • Preview Asset Pending</span>
              </div>

              <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                {project.shortDescription}
              </p>
            </div>

            {/* Bottom Direct Launch Strip */}
            <div className="z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-mono text-slate-300">
                  Direct production deployment active
                </span>
              </div>

              <div className="flex items-center gap-2">
                {onExpand && !isExpandedState && (
                  <button
                    type="button"
                    onClick={onExpand}
                    className="text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer px-2 py-1"
                  >
                    Details &amp; Expand
                  </button>
                )}

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1A56DB] hover:bg-[#2563EB] text-white text-xs font-semibold tracking-wide uppercase transition-colors"
                >
                  <span>Launch Live Site</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
