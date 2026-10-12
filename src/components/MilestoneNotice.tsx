import React from 'react';
import { GlassSurface } from './GlassSurface';
import { Button } from './Button';

interface MilestoneNoticeProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  badge?: string;
}

export function MilestoneNotice({
  isOpen,
  onClose,
  title,
  message,
  badge = 'Milestone Notice',
}: MilestoneNoticeProps) {
  React.useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassSurface
          variant="elevated"
          rounded="xl"
          className="p-6 sm:p-7 border border-slate-200 dark:border-white/[0.15] bg-white dark:bg-[#0E1420]/95 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#1A56DB] dark:text-[#60A5FA] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              {badge}
            </span>
            <button
              onClick={onClose}
              className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] cursor-pointer"
              aria-label="Close notification"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <h3
            id="milestone-title"
            className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2"
          >
            {title}
          </h3>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {message}
          </p>

          <div className="flex items-center justify-end gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={onClose}
            >
              Understood
            </Button>
          </div>
        </GlassSurface>
      </div>
    </div>
  );
}
