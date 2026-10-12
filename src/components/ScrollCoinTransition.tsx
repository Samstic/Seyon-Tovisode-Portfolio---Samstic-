import React, { useEffect, useState, useRef } from 'react';
import { personalProfile } from '../data/portfolio';

/**
 * High-precision cubic-bezier solver matching CSS cubic-bezier(x1, y1, x2, y2).
 * Uses Newton-Raphson iterations to solve for the parametric curve value.
 */
function createCubicBezier(x1: number, y1: number, x2: number, y2: number) {
  return function solve(t: number): number {
    if (t <= 0) return 0;
    if (t >= 1) return 1;

    // Newton-Raphson iteration to find parametric parameter u
    let u = t;
    for (let i = 0; i < 8; i++) {
      const currentX = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
      const dx = 3 * (1 - u) * (1 - u) * x1 + 6 * (1 - u) * u * (x2 - x1) + 3 * u * u * (1 - x2);
      if (Math.abs(currentX - t) < 1e-5 || Math.abs(dx) < 1e-6) break;
      u -= (currentX - t) / dx;
      u = Math.min(Math.max(u, 0), 1);
    }

    // Evaluate y at parameter u
    return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
  };
}

// Custom cubic-bezier timing functions:
// Natural physical rotation ease with cubic-bezier(0.4, 0, 0.2, 1) timing profile
const physicalRotationEase = createCubicBezier(0.4, 0.0, 0.2, 1.0);
// Smooth spatial trajectory ease across sections
const physicalSpatialEase = createCubicBezier(0.4, 0.0, 0.2, 1.0);

export function ScrollCoinTransition() {
  const [progress, setProgress] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Transform and geometry state
  const [coords, setCoords] = useState<{
    x: number;
    y: number;
    width: number;
    height: number;
    borderRadius: number;
    rotateY: number;
    shadowScale: number;
    opacity: number;
  }>({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    borderRadius: 16,
    rotateY: 0,
    shadowScale: 1,
    opacity: 0,
  });

  const animFrameRef = useRef<number | null>(null);

  // Check prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      // In reduced motion mode, do not animate
      return;
    }

    const updatePhysics = () => {
      const heroAnchor = document.getElementById('hero-portrait-anchor');
      const aboutAnchor = document.getElementById('about-portrait-anchor');

      if (!heroAnchor || !aboutAnchor) {
        setIsActive(false);
        return;
      }

      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const viewportWidth = window.innerWidth;
      const isMobile = viewportWidth < 768;

      const heroRect = heroAnchor.getBoundingClientRect();
      const aboutRect = aboutAnchor.getBoundingClientRect();

      // Document positions
      const heroDocX = heroRect.left + heroRect.width / 2 + window.scrollX;
      const heroDocY = heroRect.top + heroRect.height / 2 + scrollY;

      const aboutDocX = aboutRect.left + aboutRect.width / 2 + window.scrollX;
      const aboutDocY = aboutRect.top + aboutRect.height / 2 + scrollY;

      // Scroll boundaries
      // Starts as visitor leaves top of Hero
      const startScroll = 20;
      // Ends when About anchor is centered in viewport
      const endScroll = Math.max(aboutDocY - viewportHeight / 2, startScroll + 400);

      const rawProgress = (scrollY - startScroll) / (endScroll - startScroll);
      const p = Math.min(Math.max(rawProgress, 0), 1);

      setProgress(p);

      // Handle visibility of anchor placeholders to avoid duplication
      if (p <= 0.01) {
        heroAnchor.style.opacity = '1';
        aboutAnchor.style.opacity = '1';
        setIsActive(false);
        return;
      } else if (p >= 0.99) {
        heroAnchor.style.opacity = '0';
        aboutAnchor.style.opacity = '1';
        setIsActive(false);
        return;
      } else {
        heroAnchor.style.opacity = '0';
        aboutAnchor.style.opacity = '0';
        setIsActive(true);
      }

      // Coin target dimensions during transit
      const coinDiameter = isMobile ? 120 : 160;

      // Calculate width & height based on phase
      let currentWidth = coinDiameter;
      let currentHeight = coinDiameter;
      let currentRadius = 50; // percentage
      let currentRotateY = 0;

      if (p < 0.15) {
        // Phase 1: Lift & Round into coin (0 -> 0.15)
        const t = p / 0.15;
        // Custom cubic-bezier timing function for physical rotational acceleration & deceleration
        const rotationEase = physicalRotationEase(t);
        const spatialMorphEase = physicalSpatialEase(t);

        currentWidth = heroRect.width + (coinDiameter - heroRect.width) * spatialMorphEase;
        currentHeight = heroRect.height + (coinDiameter - heroRect.height) * spatialMorphEase;
        currentRadius = 16 + (50 - 16) * spatialMorphEase; // percent
        currentRotateY = rotationEase * 180; // 0 -> 180 deg
      } else if (p > 0.85) {
        // Phase 3: Settle & Expand into About frame (0.85 -> 1.0)
        const t = (p - 0.85) / 0.15;
        const rotationEase = physicalRotationEase(t);
        const spatialMorphEase = physicalSpatialEase(t);

        currentWidth = coinDiameter + (aboutRect.width - coinDiameter) * spatialMorphEase;
        currentHeight = coinDiameter + (aboutRect.height - coinDiameter) * spatialMorphEase;
        currentRadius = 50 + (16 - 50) * spatialMorphEase; // percent
        // Spins from 1260 to 1440 deg (exact multiple of 360, front face facing viewer)
        currentRotateY = 1260 + rotationEase * 180;
      } else {
        // Phase 2: Steady spin and transit (0.15 -> 0.85)
        const t = (p - 0.15) / 0.70;
        currentWidth = coinDiameter;
        currentHeight = coinDiameter;
        currentRadius = 50;

        // Apply physical cubic-bezier to each half-turn revolution
        // 6 half-turns = 1080 deg delta (from 180 deg to 1260 deg)
        const totalHalfTurns = 6;
        const turnProgress = t * totalHalfTurns;
        const currentTurnIndex = Math.min(Math.floor(turnProgress), totalHalfTurns - 1);
        const turnFraction = turnProgress - currentTurnIndex;
        const easedFraction = physicalRotationEase(turnFraction);

        currentRotateY = 180 + (currentTurnIndex + easedFraction) * 180;
      }

      // Compute physical shadow scale based on rotation angle (thinner when edge-on)
      const rad = (currentRotateY * Math.PI) / 180;
      const cosAngle = Math.abs(Math.cos(rad));
      // Clamp minimum shadow width so it doesn't disappear completely
      const shadowScale = Math.max(cosAngle, 0.18);

      // Interpolate center coordinates in document space using custom spatial cubic-bezier
      const smoothP = physicalSpatialEase(p);
      const currentDocX = heroDocX + (aboutDocX - heroDocX) * smoothP;
      const currentDocY = heroDocY + (aboutDocY - heroDocY) * smoothP;

      // Convert to viewport screen coordinates
      const screenCenterX = currentDocX - window.scrollX;
      let screenCenterY = currentDocY - scrollY;

      // Keep coin safely in viewport during transit
      const paddingY = 80;
      screenCenterY = Math.min(
        Math.max(screenCenterY, paddingY),
        viewportHeight - paddingY
      );

      setCoords({
        x: screenCenterX - currentWidth / 2,
        y: screenCenterY - currentHeight / 2,
        width: currentWidth,
        height: currentHeight,
        borderRadius: currentRadius,
        rotateY: currentRotateY,
        shadowScale,
        opacity: 1,
      });
    };

    const handleScrollOrResize = () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      animFrameRef.current = requestAnimationFrame(updatePhysics);
    };

    window.addEventListener('scroll', handleScrollOrResize, { passive: true });
    window.addEventListener('resize', handleScrollOrResize, { passive: true });

    // Initial calculation
    handleScrollOrResize();

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize);
      window.removeEventListener('resize', handleScrollOrResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      // Reset placeholder visibility on unmount
      const heroAnchor = document.getElementById('hero-portrait-anchor');
      const aboutAnchor = document.getElementById('about-portrait-anchor');
      if (heroAnchor) heroAnchor.style.opacity = '1';
      if (aboutAnchor) aboutAnchor.style.opacity = '1';
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion || !isActive) {
    return null;
  }

  // Calculate dynamic lighting sheen based on current rotation angle
  const currentAngleDeg = coords.rotateY % 360;
  const sheenOpacity = Math.max(0, Math.cos((currentAngleDeg * Math.PI) / 180) * 0.35);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
      style={{ perspective: '1200px' }}
    >
      {/* Moving 3D Coin Object */}
      <div
        className="absolute will-change-transform"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          width: `${coords.width}px`,
          height: `${coords.height}px`,
          transformStyle: 'preserve-3d',
          transform: `rotateY(${coords.rotateY}deg)`,
        }}
      >
        {/* Physical Drop Shadow beneath the coin */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 h-6 rounded-full bg-black/60 blur-md pointer-events-none transition-transform"
          style={{
            width: `${coords.width * 0.8}px`,
            transform: `scaleX(${coords.shadowScale}) scaleY(0.6)`,
          }}
        />

        {/* 3D Coin Core Container */}
        <div
          className="relative w-full h-full overflow-hidden"
          style={{
            borderRadius: `${coords.borderRadius}%`,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Front Face: Portrait Photograph */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden bg-[#0A0E16]"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translateZ(2px)',
              borderRadius: `${coords.borderRadius}%`,
            }}
          >
            <picture className="w-full h-full block">
              {personalProfile.portrait.webpSrc && (
                <source srcSet={personalProfile.portrait.webpSrc} type="image/webp" />
              )}
              <img
                src={personalProfile.portrait.src}
                alt={personalProfile.portrait.alt}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top"
              />
            </picture>

            {/* Minted Coin Outer Bevel Ring */}
            <div
              className="absolute inset-0 pointer-events-none border border-white/20 shadow-[inset_0_0_12px_rgba(0,0,0,0.85),inset_0_2px_4px_rgba(255,255,255,0.4)]"
              style={{ borderRadius: `${coords.borderRadius}%` }}
            />

            {/* Dynamic Specular Sheen across Front Face */}
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/0 via-white/30 to-white/0"
              style={{
                opacity: sheenOpacity,
                mixBlendMode: 'overlay',
                borderRadius: `${coords.borderRadius}%`,
              }}
            />
          </div>

          {/* Back Face: Obsidian / Cobalt Brand Medallion */}
          <div
            className="absolute inset-0 w-full h-full overflow-hidden bg-[#0B0F17] flex flex-col items-center justify-center p-3 text-center border border-white/15"
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(2px)',
              borderRadius: `${coords.borderRadius}%`,
              background: 'radial-gradient(circle at 35% 35%, #182338 0%, #0B0F17 80%)',
            }}
          >
            {/* Concentric Minted Circles */}
            <div className="absolute inset-2 rounded-full border border-white/10 pointer-events-none" />
            <div className="absolute inset-4 rounded-full border border-white/5 pointer-events-none" />

            {/* Medallion Insignia Logo */}
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-lg overflow-hidden bg-[#131B2A] border border-white/15 flex items-center justify-center p-1.5 shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
              <img
                src={personalProfile.logo.src}
                alt={personalProfile.logo.alt}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Monogram / Brand Text */}
            <span className="font-sans font-bold text-[10px] tracking-[0.14em] text-slate-200 uppercase mt-2">
              {personalProfile.brandName}
            </span>
            <span className="text-[8px] font-mono tracking-widest text-[#60A5FA] uppercase">
              PORTFOLIO · 2026
            </span>

            {/* Outer Bevel for Back Face */}
            <div
              className="absolute inset-0 pointer-events-none border border-white/20 shadow-[inset_0_0_12px_rgba(0,0,0,0.85)]"
              style={{ borderRadius: `${coords.borderRadius}%` }}
            />
          </div>

          {/* Physical Coin Rim Edge Layer (Gives thickness at edge-on 90deg / 270deg) */}
          <div
            className="absolute inset-0 pointer-events-none rounded-full border-2 border-slate-600/60 shadow-[0_0_6px_rgba(255,255,255,0.2)]"
            style={{
              transform: 'translateZ(0px)',
              borderRadius: `${coords.borderRadius}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
