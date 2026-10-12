import React, { useState } from 'react';
import { CONTACT_CONFIG, ContactChannel } from '../data/contact';
import { personalProfile } from '../data/portfolio';
import { GlassSurface } from './GlassSurface';
import { Button } from './Button';
import { Display, Heading, Body, Label } from './Typography';

export function ContactSection() {
  const [isInteractionOpen, setIsInteractionOpen] = useState(true);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Structured inquiry form state (prepares architecture for project inquiry mailto)
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [selectedProjectType, setSelectedProjectType] = useState(CONTACT_CONFIG.projectTypes[0]);
  const [inquiryMessage, setInquiryMessage] = useState('');

  const emailChannel = CONTACT_CONFIG.channels.find((c) => c.type === 'email') as ContactChannel;
  const externalChannels = CONTACT_CONFIG.channels.filter((c) => c.type !== 'email');

  const handleCopyEmail = async () => {
    if (emailChannel?.value) {
      try {
        await navigator.clipboard.writeText(emailChannel.value);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
      } catch {
        // Fallback if clipboard API is restricted
        setCopiedEmail(false);
      }
    }
  };

  const handleDraftInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailChannel?.value) return;

    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedProjectType}${inquiryName ? ` — ${inquiryName}` : ''}`
    );
    const bodyLines = [
      `Name: ${inquiryName || 'Not specified'}`,
      `Email: ${inquiryEmail || 'Not specified'}`,
      `Project Type: ${selectedProjectType}`,
      '',
      'Project Scope & Details:',
      inquiryMessage || 'I would like to initiate a conversation regarding an upcoming initiative.',
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));

    // Open direct client mailto
    window.location.href = `mailto:${emailChannel.value}?subject=${subject}&body=${body}`;
  };

  const renderChannelIcon = (type: ContactChannel['type']) => {
    switch (type) {
      case 'email':
        return (
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
          </svg>
        );
      case 'instagram':
        return (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
          </svg>
        );
      case 'linkedin':
        return (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        );
    }
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Collaboration Experience"
      className="relative w-full py-20 sm:py-28 lg:py-32 border-t border-white/[0.06] overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      {/* Background Architectural Canvas Accents (Subtle and controlled with ambient breathing) */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[550px] h-[550px] rounded-full bg-[#1A56DB]/[0.04] blur-[170px] animate-ambient-breathe"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-10 right-1/4 w-[380px] h-[380px] rounded-full bg-[#3B82F6]/[0.03] blur-[140px] animate-ambient-breathe-delayed"
        aria-hidden="true"
      />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* Section Header & Authoritative Positioning */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-white/[0.06]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1A56DB]" />
              <Label size="sm" accent className="tracking-[0.14em]">
                {CONTACT_CONFIG.sectionLabel}
              </Label>
            </div>

            <Display size="lg" className="text-white uppercase tracking-tight">
              {CONTACT_CONFIG.headline}
            </Display>

            <Body size="lg" className="text-slate-300 max-w-xl leading-relaxed">
              {CONTACT_CONFIG.subheadline}
            </Body>
          </div>

          {/* Availability Status Badge */}
          <div className="self-start lg:self-end">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0E1420] border border-white/[0.08] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[11px] font-mono font-bold tracking-[0.08em] text-slate-200 uppercase">
                {CONTACT_CONFIG.availabilityBadge}
              </span>
            </div>
          </div>
        </div>

        {/* Central Conclusion Visual Anchor */}
        <div className="max-w-4xl mx-auto">
          <GlassSurface
            variant="elevated"
            rounded="2xl"
            className="p-8 sm:p-12 lg:p-14 border border-white/[0.1] relative overflow-hidden text-center space-y-8"
          >
            {/* Visual Header Identity */}
            <div className="space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-semibold tracking-wider text-[#60A5FA] uppercase">
                Let's Talk
              </span>

              <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Start a Conversation
              </h3>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
                Whether you're looking for frontend craftsmanship, full-stack engineering, or visual design systems, I'm always open to discussing new opportunities and interesting builds.
              </p>
            </div>

            {/* Dominant Primary Contact CTA & Direct Email Link */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setIsInteractionOpen(!isInteractionOpen)}
                aria-expanded={isInteractionOpen}
                aria-controls="contact-channels-panel"
                rightIcon={
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isInteractionOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                }
              >
                {CONTACT_CONFIG.primaryActionLabel}
              </Button>

              {emailChannel && (
                <a
                  href={emailChannel.href}
                  aria-label={emailChannel.ariaLabel}
                  className="inline-flex items-center justify-center text-xs sm:text-sm font-semibold tracking-[0.04em] uppercase px-6 py-3.5 rounded-xl bg-white/[0.04] text-slate-200 hover:text-white hover:bg-white/[0.08] hover:-translate-y-0.5 hover:shadow-lg border border-white/[0.1] hover:border-white/[0.22] motion-spring active:translate-y-0 active:scale-98 transition-all min-h-[48px]"
                >
                  Direct Mail: {emailChannel.value}
                </a>
              )}
            </div>

            {/* Direct Channel Reveal (Active Contact Interaction) */}
            {isInteractionOpen && (
              <div
                id="contact-channels-panel"
                className="pt-8 border-t border-white/[0.08] text-left space-y-8 animate-reveal-up"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Direct Verified Channels Directory */}
                  <div className="md:col-span-5 space-y-5">
                    
                    {/* Email Card */}
                    <div className="p-5 rounded-xl bg-[#090D15]/80 border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                        <span className="text-[11px] font-mono font-bold tracking-[0.1em] text-[#60A5FA] uppercase flex items-center gap-2">
                          {renderChannelIcon('email')}
                          DIRECT EMAIL
                        </span>
                        <span className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          PRIMARY
                        </span>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <span className="text-xs text-slate-400 font-mono">
                            Email Address:
                          </span>
                          <div className="text-sm font-semibold text-white font-mono break-all mt-0.5">
                            {emailChannel.value}
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <a
                            href={emailChannel.href}
                            aria-label={emailChannel.ariaLabel}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#1A56DB] text-white text-xs font-semibold uppercase tracking-wider hover:bg-[#2563EB] hover:-translate-y-0.5 active:translate-y-0 active:scale-95 motion-spring transition-all shadow-[0_4px_14px_rgba(26,86,219,0.3)]"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Open Mail Client
                          </a>

                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address to clipboard"
                            className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider motion-spring transition-all cursor-pointer hover:-translate-y-0.5 active:translate-y-0 active:scale-95 ${
                              copiedEmail
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.3)] scale-[1.02]'
                                : 'bg-white/[0.06] text-slate-200 hover:text-white hover:bg-white/[0.1] border border-white/[0.1] hover:border-white/[0.2]'
                            }`}
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              {copiedEmail ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              )}
                            </svg>
                            {copiedEmail ? 'Copied!' : 'Copy Address'}
                          </button>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-white/[0.04]">
                        Opens your default email application.
                      </p>
                    </div>

                    {/* Verified Messaging & Social Network Links */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold tracking-[0.1em] text-slate-400 uppercase">
                        Direct Channels &amp; Social
                      </span>

                      <div className="space-y-2">
                        {externalChannels.map((channel) => (
                          <a
                            key={channel.id}
                            href={channel.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={channel.ariaLabel}
                            className="p-3.5 rounded-xl bg-[#0E1420]/75 hover:bg-[#131B2A] border border-white/[0.08] hover:border-white/[0.22] hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(26,86,219,0.22)] motion-spring flex items-center justify-between text-xs transition-all group"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-slate-300 group-hover:text-white group-hover:border-[#60A5FA]/40 group-hover:scale-105 motion-spring transition-all">
                                {renderChannelIcon(channel.type)}
                              </div>
                              <div>
                                <span className="font-semibold text-slate-200 group-hover:text-white block font-sans transition-colors">
                                  {channel.name}
                                </span>
                                <span className="text-[11px] text-slate-400 font-mono">
                                  {channel.displayHandle}
                                </span>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 text-slate-400 group-hover:text-[#60A5FA] font-mono text-[11px] transition-colors">
                              <span>Open</span>
                              <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Column: Structured Inquiry Composer (Prepares Direct Email) */}
                  <div className="md:col-span-7">
                    <form
                      onSubmit={handleDraftInquiry}
                      className="p-6 sm:p-7 rounded-xl bg-[#090D15]/90 border border-white/[0.08] space-y-4"
                    >
                      <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                        <span className="text-[11px] font-mono font-bold tracking-[0.1em] text-slate-300 uppercase">
                          Project Inquiry Form
                        </span>
                        <span className="text-[10px] font-mono text-slate-500">
                          Prepares an Email
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="inquiry-name"
                            className="block text-xs font-mono text-slate-300 uppercase"
                          >
                            Your Name / Company
                          </label>
                          <input
                            id="inquiry-name"
                            type="text"
                            value={inquiryName}
                            onChange={(e) => setInquiryName(e.target.value)}
                            placeholder="e.g. Alex Morgan"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="inquiry-email"
                            className="block text-xs font-mono text-slate-300 uppercase"
                          >
                            Email Address
                          </label>
                          <input
                            id="inquiry-email"
                            type="email"
                            value={inquiryEmail}
                            onChange={(e) => setInquiryEmail(e.target.value)}
                            placeholder="e.g. alex@example.com"
                            className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA]"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="inquiry-type"
                          className="block text-xs font-mono text-slate-300 uppercase"
                        >
                          Project Type
                        </label>
                        <select
                          id="inquiry-type"
                          value={selectedProjectType}
                          onChange={(e) => setSelectedProjectType(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-xs sm:text-sm text-slate-100 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA] cursor-pointer"
                        >
                          {CONTACT_CONFIG.projectTypes.map((type, i) => (
                            <option key={i} value={type} className="bg-[#0B0F17] text-slate-200">
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="inquiry-message"
                          className="block text-xs font-mono text-slate-300 uppercase"
                        >
                          Project Details or Message
                        </label>
                        <textarea
                          id="inquiry-message"
                          rows={3}
                          value={inquiryMessage}
                          onChange={(e) => setInquiryMessage(e.target.value)}
                          placeholder="Briefly outline your goals, timeline, or key ideas..."
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[#0B0F17] border border-white/[0.1] text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#60A5FA] focus:ring-1 focus:ring-[#60A5FA] resize-none"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-[11px] text-slate-400 font-mono">
                          Prepares a draft in your email app.
                        </p>

                        <Button
                          type="submit"
                          variant="primary"
                          size="md"
                          rightIcon={
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          }
                        >
                          Draft Email
                        </Button>
                      </div>
                    </form>
                  </div>

                </div>
              </div>
            )}
          </GlassSurface>
        </div>

      </div>
    </section>
  );
}
