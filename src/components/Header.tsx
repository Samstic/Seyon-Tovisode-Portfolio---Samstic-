import React, { useState, useEffect } from 'react';
import { personalProfile, NAV_ITEMS, NavItem } from '../data/portfolio';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  activeSectionId?: string;
  onNavClick: (item: NavItem) => void;
  onCtaClick: () => void;
}

export function Header({ activeSectionId = 'home', onNavClick, onCtaClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoSrc, setLogoSrc] = useState<string>(personalProfile.logo.src);
  const headerContainerRef = React.useRef<HTMLDivElement>(null);

  const handleLogoError = () => {
    if (logoSrc === personalProfile.logo.src) {
      setLogoSrc(personalProfile.logo.altSrc);
    }
  };

  // Close mobile menu on Escape key press or click outside
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerContainerRef.current && !headerContainerRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [mobileMenuOpen]);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const homeItem = NAV_ITEMS.find((item) => item.id === 'home');
    if (homeItem) {
      onNavClick(homeItem);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 transition-all duration-300">
      {/* Container with restrained glass treatment */}
      <div ref={headerContainerRef} className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 pt-4">
        <div className="h-16 sm:h-18 px-4 sm:px-6 bg-white/85 dark:bg-[#0B0F17]/85 backdrop-blur-2xl border border-slate-200/80 dark:border-white/[0.08] rounded-xl sm:rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.5)] flex items-center justify-between transition-colors">
          
          {/* Zone 1: Brand Mark & Identity */}
          <a
            href="#home"
            onClick={handleLogoClick}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-lg py-1 px-1 transition-transform duration-200 active:scale-95"
            aria-label="Seyon Tovisode Portfolio Homepage"
          >
            {/* Authoritative Brand Logo */}
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden bg-slate-100 dark:bg-[#131B2A] border border-slate-200 dark:border-white/[0.1] flex items-center justify-center p-1 group-hover:border-[#3B82F6]/60 group-hover:scale-105 group-hover:shadow-[0_0_14px_rgba(59,130,246,0.3)] transition-all duration-300 motion-spring">
              <img
                src={logoSrc}
                alt={personalProfile.logo.alt}
                onError={handleLogoError}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:rotate-3"
              />
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans font-bold text-sm sm:text-base tracking-[0.04em] text-slate-900 group-hover:text-[#1A56DB] dark:text-slate-100 dark:group-hover:text-white transition-colors uppercase whitespace-nowrap">
                {personalProfile.brandName}
              </span>
              <span className="hidden sm:inline-block font-sans text-[10px] tracking-[0.08em] text-slate-500 group-hover:text-slate-700 dark:text-slate-400 dark:group-hover:text-slate-300 uppercase font-medium transition-colors">
                Software &amp; Design
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-6 lg:gap-8"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavClick(item)}
                  className={`relative text-xs tracking-[0.08em] uppercase transition-all duration-200 cursor-pointer py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded hover:-translate-y-0.5 active:translate-y-0 ${
                    isActive
                      ? 'text-[#1A56DB] dark:text-white font-bold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white font-medium'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gradient-to-r from-[#1A56DB] to-[#3B82F6] dark:from-[#60A5FA] dark:to-[#3B82F6] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action, Theme Toggle & Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle (Both Desktop & Mobile viewable) */}
            <ThemeToggle />

            {/* Desktop Action */}
            <button
              type="button"
              onClick={onCtaClick}
              className="hidden sm:inline-flex items-center justify-center text-xs font-semibold tracking-[0.06em] uppercase px-4 py-2 rounded-lg bg-slate-100 dark:bg-white/[0.06] text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-white/[0.12] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/[0.12] hover:border-slate-300 dark:hover:border-white/[0.22] hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:scale-95 transition-all duration-200 motion-spring cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              Get in Touch
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-white/[0.06] border border-slate-200 dark:border-white/[0.1] text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/[0.1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden mt-2 p-3.5 bg-white/95 dark:bg-[#0E1420]/95 backdrop-blur-2xl border border-slate-200 dark:border-white/[0.1] rounded-xl shadow-2xl space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-200"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSectionId === item.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavClick(item);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs tracking-wider uppercase transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 dark:bg-white/[0.1] text-[#1A56DB] dark:text-white font-bold'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white font-medium'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB] dark:bg-[#60A5FA]" />
                  )}
                </button>
              );
            })}

            <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08] flex items-center justify-between px-1">
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Theme
              </span>
              <ThemeToggle showLabel={true} />
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onCtaClick();
                }}
                className="w-full py-2.5 rounded-lg bg-[#1A56DB] text-white text-xs font-semibold tracking-wider uppercase text-center hover:bg-[#2563EB] transition-colors cursor-pointer shadow-sm"
              >
                Get in Touch
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
