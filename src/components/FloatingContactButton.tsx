import React, { useState, useEffect, useRef } from 'react';
import { CONTACT_CONFIG, ContactChannel } from '../data/contact';

export function FloatingContactButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);
  const [isContactSectionInView, setIsContactSectionInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const glitchTimeoutRef = useRef<number | null>(null);
  const glitchIntervalRef = useRef<number | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // IntersectionObserver to intelligently detect Contact section
  useEffect(() => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // When entering contact section, hide floating button; when leaving, show it
        setIsContactSectionInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setIsOpen(false);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  // Occasional subtle micro-glitch effect
  useEffect(() => {
    if (prefersReducedMotion || isContactSectionInView) return;

    const triggerGlitch = () => {
      setIsGlitching(true);
      glitchTimeoutRef.current = window.setTimeout(() => {
        setIsGlitching(false);
      }, 160);
    };

    // Trigger subtle micro-glitch every ~6.5 seconds
    glitchIntervalRef.current = window.setInterval(triggerGlitch, 6500);

    return () => {
      if (glitchIntervalRef.current) clearInterval(glitchIntervalRef.current);
      if (glitchTimeoutRef.current) clearTimeout(glitchTimeoutRef.current);
    };
  }, [prefersReducedMotion, isContactSectionInView]);

  // Click outside and Escape key to close popover
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const renderChannelIcon = (type: ContactChannel['type']) => {
    switch (type) {
      case 'whatsapp':
        return (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        );
      case 'email':
        return (
          <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      case 'linkedin':
        return (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        );
    }
  };

  // If in contact section, smoothly disappear so it does not compete
  const isHidden = isContactSectionInView;

  return (
    <div
      ref={containerRef}
      className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
        isHidden
          ? 'opacity-0 scale-90 pointer-events-none translate-y-3'
          : 'opacity-100 scale-100'
      }`}
    >
      {/* Expanded Contact Popover Menu */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Direct Contact Channels"
          className="absolute bottom-14 right-0 mb-2 w-72 sm:w-80 rounded-2xl bg-white/95 dark:bg-[#0B0F17]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/15 p-4 shadow-xl dark:shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-3 animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Popover Header */}
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-white/[0.08]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-[0.14em] text-slate-800 dark:text-slate-300 uppercase">
                Contact Channels
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close contact menu"
              className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A56DB] cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Contact Methods in Strict Priority Order */}
          <div className="space-y-2">
            {CONTACT_CONFIG.channels.map((channel) => {
              const isWhatsApp = channel.type === 'whatsapp';
              const isEmail = channel.type === 'email';

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target={channel.isExternal ? '_blank' : undefined}
                  rel={channel.isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={channel.ariaLabel}
                  onClick={() => setIsOpen(false)}
                  className={`group block p-3 rounded-xl border transition-all duration-200 motion-spring text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] hover:-translate-y-0.5 active:translate-y-0 ${
                    isWhatsApp
                      ? 'bg-emerald-50 dark:bg-emerald-950/25 border-emerald-200 dark:border-emerald-500/35 hover:bg-emerald-100 dark:hover:bg-emerald-900/35 hover:border-emerald-400/60 shadow-xs'
                      : isEmail
                      ? 'bg-blue-50/80 dark:bg-[#131B2B]/70 border-blue-200 dark:border-white/10 hover:border-blue-400 dark:hover:border-[#60A5FA]/40 hover:bg-blue-100 dark:hover:bg-[#1A56DB]/20 shadow-xs'
                      : 'bg-slate-50 dark:bg-[#0E1420]/60 border-slate-200 dark:border-white/[0.06] hover:border-slate-300 dark:hover:border-white/20 hover:bg-slate-100 dark:hover:bg-[#131B2A] shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center transition-colors ${
                          isWhatsApp
                            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 group-hover:bg-emerald-500/30'
                            : isEmail
                            ? 'bg-[#1A56DB]/15 text-[#1A56DB] dark:text-[#60A5FA]'
                            : 'bg-slate-200/80 dark:bg-white/[0.05] text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white'
                        }`}
                      >
                        {renderChannelIcon(channel.type)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-sans font-bold text-xs uppercase tracking-wide ${
                              isWhatsApp ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-900 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white'
                            }`}
                          >
                            {channel.name}
                          </span>
                          {isWhatsApp && (
                            <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-500/30 font-semibold uppercase">
                              FASTEST
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400 block mt-0.5">
                          {channel.statusNote}
                        </span>
                      </div>
                    </div>

                    <svg
                      className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition-all"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </a>
              );
            })}
          </div>

          <p className="text-[10px] font-mono text-slate-500 dark:text-slate-400 text-center pt-1">
            Seyon Tovisode · Direct Communication
          </p>
        </div>
      )}

      {/* Floating Trigger Button with Micro-Glitch Accent */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label="Open contact options"
        className={`group relative h-10 px-4 rounded-full bg-white/95 dark:bg-[#0B0F17]/90 backdrop-blur-xl border flex items-center gap-2.5 shadow-md dark:shadow-[0_10px_30px_rgba(0,0,0,0.6)] cursor-pointer select-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] dark:focus-visible:ring-[#60A5FA] active:scale-95 ${
          isOpen
            ? 'border-[#1A56DB] dark:border-[#60A5FA] bg-blue-50 dark:bg-[#131B2B] text-slate-900 dark:text-white ring-2 ring-[#1A56DB]/20 dark:ring-[#60A5FA]/20'
            : isGlitching
            ? 'border-blue-500 dark:border-cyan-400/80 bg-blue-50/90 dark:bg-[#141F32] translate-x-[1px]'
            : 'border-slate-300 dark:border-white/15 hover:border-slate-400 dark:hover:border-white/30 hover:bg-slate-50 dark:hover:bg-[#131B2A] text-slate-800 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'
        }`}
      >
        {/* Availability Active Indicator */}
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>

        {/* Glitch Identity Label */}
        <span
          className={`font-mono text-xs font-bold tracking-wider uppercase transition-colors ${
            isGlitching ? 'text-[#1A56DB] dark:text-cyan-300' : 'text-slate-900 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white'
          }`}
        >
          {isGlitching ? 'CON—TACT' : 'CONTACT'}
        </span>

        {/* Small Directional Icon */}
        <svg
          className={`w-3.5 h-3.5 text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
