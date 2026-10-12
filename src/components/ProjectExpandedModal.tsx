import React, { useEffect } from 'react';
import { Project } from '../data/projects';
import { ProjectBrowserPreview } from './ProjectBrowserPreview';

export interface ProjectExpandedModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectExpandedModal({
  project,
  isOpen,
  onClose,
}: ProjectExpandedModalProps) {
  // Handle ESC key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock background scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      {/* Background click dismiss */}
      <div
        className="fixed inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Floating Viewport Fixed Close Button (Always visible and clickable regardless of scroll position) */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close expanded view"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[110] flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#131B2A]/90 hover:bg-[#1A56DB] text-slate-200 hover:text-white border border-white/[0.2] backdrop-blur-xl shadow-2xl transition-all cursor-pointer group active:scale-95"
      >
        <span className="text-xs font-semibold uppercase tracking-wider">Close</span>
        <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white/[0.1] rounded text-slate-300">
          ESC
        </kbd>
        <svg className="w-4 h-4 transition-transform group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="relative w-full max-w-4xl max-h-[90vh] my-auto overflow-y-auto bg-white dark:bg-[#0B0F17] border border-slate-200 dark:border-white/[0.16] rounded-2xl shadow-2xl p-5 sm:p-8 space-y-6 z-10 custom-scrollbar">
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-white/[0.08] pr-16 sm:pr-0">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] font-bold">
              PROJECT {project.number} · PREVIEW
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-[10px] font-mono text-slate-700 dark:text-slate-300 uppercase border border-slate-200 dark:border-white/[0.06]">
              {project.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close expanded project view"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/[0.06] hover:bg-slate-200 dark:hover:bg-white/[0.15] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/[0.1] transition-colors cursor-pointer text-xs font-semibold"
          >
            <span>Close</span>
            <kbd className="px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-white/[0.1] rounded text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-transparent">ESC</kbd>
            <svg className="w-3.5 h-3.5 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Browser Window Presentation */}
        <div>
          <ProjectBrowserPreview
            project={project}
            isExpandedState={true}
          />
        </div>

        {/* Narrative & Verified Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2 items-start">
          <div className="md:col-span-8 space-y-3">
            <h3 id="modal-project-title" className="font-sans font-bold text-2xl text-slate-900 dark:text-white tracking-tight">
              {project.title}
            </h3>
            <p className="font-sans text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.shortDescription}
            </p>
            {project.details && (
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                {project.details.overview}
              </p>
            )}
          </div>

          <div className="md:col-span-4 space-y-4 md:border-l md:border-slate-200 dark:md:border-white/[0.08] md:pl-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                Website
              </span>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#1A56DB] dark:text-[#60A5FA] hover:underline break-all block"
              >
                {project.domain}
              </a>
            </div>

            {/* Display Role only when supplied */}
            {project.role && (
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1">
                  Role
                </span>
                <span className="font-sans text-xs text-slate-800 dark:text-slate-200">
                  {project.role}
                </span>
              </div>
            )}

            {/* Display Verified Technologies only when supplied */}
            {project.technologies && project.technologies.length > 0 && (
              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
                  Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-slate-100 dark:bg-white/[0.06] text-[10px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-transparent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1A56DB] hover:bg-[#2563EB] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-lg"
              >
                <span>Open Live Project</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
