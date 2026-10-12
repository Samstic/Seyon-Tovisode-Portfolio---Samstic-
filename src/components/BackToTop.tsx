import React, { useState, useEffect } from 'react';

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show when scrolled down past 450px
      if (window.scrollY > 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top of portfolio"
      className="fixed bottom-6 left-6 z-40 p-2.5 sm:p-3 rounded-xl bg-white/90 dark:bg-[#0E1420]/85 backdrop-blur-xl border border-slate-200 dark:border-white/[0.12] text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-[#1A56DB] dark:hover:border-[#60A5FA]/40 hover:bg-slate-100 dark:hover:bg-[#131B2A] hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-[0_12px_36px_rgba(26,86,219,0.35)] shadow-md dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)] transition-all duration-300 motion-spring cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] dark:focus-visible:ring-[#60A5FA] active:translate-y-0 active:scale-90 group animate-reveal-up"
    >
      <div className="flex items-center gap-2">
        <svg
          className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
        <span className="hidden sm:inline-block text-[11px] font-mono uppercase tracking-wider font-semibold">
          Top
        </span>
      </div>
    </button>
  );
}
