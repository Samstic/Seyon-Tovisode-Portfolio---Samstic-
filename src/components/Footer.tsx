import React, { useState } from 'react';
import { personalProfile, NAV_ITEMS, NavItem } from '../data/portfolio';
import { CONTACT_CONFIG } from '../data/contact';

interface FooterProps {
  onNavClick: (item: NavItem) => void;
}

export function Footer({ onNavClick }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const [logoSrc, setLogoSrc] = useState<string>(personalProfile.logo.src);

  const handleLogoError = () => {
    if (logoSrc === personalProfile.logo.src) {
      setLogoSrc(personalProfile.logo.altSrc);
    }
  };

  return (
    <footer
      aria-label="Portfolio Footer"
      className="relative w-full border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-[#080B11] text-slate-600 dark:text-slate-400 py-16 sm:py-20 overflow-hidden transition-colors"
    >
      {/* Subtle background ambient line */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-slate-300 dark:via-white/[0.08] to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-12 border-b border-slate-200 dark:border-white/[0.06]">
          
          {/* Identity & Mission (md:col-span-5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/95 border border-slate-200 dark:border-white/20 flex items-center justify-center p-1 group-hover:border-[#1A56DB] dark:group-hover:border-[#60A5FA]/60 group-hover:scale-105 group-hover:shadow-[0_0_12px_rgba(26,86,219,0.2)] motion-spring transition-all duration-300">
                <img
                  src={logoSrc}
                  alt={personalProfile.logo.alt}
                  onError={handleLogoError}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-sans font-bold text-base text-slate-900 dark:text-slate-100 uppercase tracking-wider group-hover:text-[#1A56DB] dark:group-hover:text-white transition-colors">
                {personalProfile.brandName}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed font-sans">
              Full-Stack Software Engineer &amp; Digital Designer. Building responsive web applications, design systems, and thoughtful interfaces.
            </p>

            <div className="pt-1 flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Select Projects &amp; Roles</span>
            </div>
          </div>

          {/* Quick Navigation Shortcuts (md:col-span-3) */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-semibold tracking-wider text-slate-900 dark:text-slate-200 uppercase">
              Navigation
            </span>

              <ul className="space-y-2">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onNavClick(item)}
                      className="text-xs uppercase tracking-wider text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#1A56DB] rounded py-0.5"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
          </div>

          {/* Contact Channels (md:col-span-4) */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-semibold tracking-wider text-slate-900 dark:text-slate-200 uppercase">
              Contact
            </span>

            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a
                  href={`mailto:${CONTACT_CONFIG.primaryEmail}`}
                  aria-label="Email Seyon Tovisode"
                  className="group flex items-center justify-between text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:-translate-y-0.5 transition-all duration-200 motion-spring py-0.5"
                >
                  <span className="text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300">Email:</span>
                  <span className="text-slate-900 dark:text-slate-200 group-hover:text-[#1A56DB] dark:group-hover:text-[#60A5FA] transition-colors underline decoration-slate-300 dark:decoration-white/[0.2] underline-offset-4">
                    {CONTACT_CONFIG.primaryEmail}
                  </span>
                </a>
              </li>

              {CONTACT_CONFIG.channels
                .filter((c) => c.type !== 'email')
                .map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={channel.ariaLabel}
                      className="group flex items-center justify-between text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white hover:-translate-y-0.5 transition-all duration-200 motion-spring py-0.5"
                    >
                      <span className="text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300">{channel.name}:</span>
                      <span className="text-slate-900 dark:text-slate-200 group-hover:text-[#1A56DB] dark:group-hover:text-[#60A5FA] transition-colors flex items-center gap-1">
                        <span>{channel.displayHandle}</span>
                        <svg className="w-3 h-3 text-slate-400 dark:text-slate-500 group-hover:text-[#1A56DB] dark:group-hover:text-[#60A5FA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
            </ul>

            <p className="text-[11px] font-mono text-slate-500 pt-1">
              Direct, confidential communication channels.
            </p>
          </div>

        </div>

        {/* Legal & Authorship Bottom Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div>
            <span>© {currentYear} {personalProfile.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-3 text-slate-500 dark:text-slate-400">
            <span>Single-Page Portfolio</span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">•</span>
            <span>TypeScript · React · Tailwind CSS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
