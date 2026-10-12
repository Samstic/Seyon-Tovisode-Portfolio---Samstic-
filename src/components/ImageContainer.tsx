import React, { useState, useRef, useEffect } from 'react';

export interface ImageContainerProps {
  src: string;
  webpSrc?: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  aspectRatio?: 'square' | 'portrait' | 'tall' | 'landscape';
  enableTilt?: boolean;
  priority?: boolean;
}

export function ImageContainer({
  src,
  webpSrc,
  fallbackSrc,
  alt,
  className = '',
  aspectRatio = 'tall',
  enableTilt = true,
  priority = false,
}: ImageContainerProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(priority);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Sync state if src changes
  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  // Check if image is already cached/completed on mount
  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setIsLoaded(true);
    }
  }, [currentSrc]);

  // Check prefers-reduced-motion
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableTilt || prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Very subtle tilt (maximum 3.5 degrees) for a dignified, controlled feel
    const rotateX = ((y - centerY) / centerY) * -3.5;
    const rotateY = ((x - centerX) / centerX) * 3.5;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleImageError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  const aspectClasses = {
    square: 'aspect-square',
    portrait: 'aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] lg:aspect-[3/4]',
    tall: 'aspect-[9/14] sm:aspect-[4/5] lg:aspect-[9/13]',
    landscape: 'aspect-[16/10]',
  }[aspectRatio];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
      className={`relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-[#0F1420] border border-slate-300/80 dark:border-white/[0.12] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12)] dark:shadow-[0_20px_50px_-10px_rgba(0,0,0,0.65)] ${className}`}
    >
      <div
        className="w-full h-full transition-transform duration-300 ease-out will-change-transform"
        style={{
          transform:
            enableTilt && !prefersReducedMotion
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.01, 1.01, 1.01)`
              : 'none',
        }}
      >
        <div className={`relative w-full ${aspectClasses} overflow-hidden bg-slate-100 dark:bg-[#0A0E16]`}>
          {!hasError ? (
            <picture className="w-full h-full block">
              {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
              <img
                ref={imgRef}
                src={currentSrc}
                alt={alt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                {...(priority ? { fetchPriority: 'high' } : {})}
                referrerPolicy="no-referrer"
                onError={handleImageError}
                onLoad={() => setIsLoaded(true)}
                className={`w-full h-full object-cover object-top transition-opacity duration-200 ${
                  isLoaded ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </picture>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#131B2A]">
              <div className="w-16 h-16 rounded-full bg-white/[0.05] border border-white/[0.1] flex items-center justify-center mb-3 text-slate-400">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <span className="text-sm font-semibold text-slate-200">Seyon Tovisode</span>
              <span className="text-xs text-slate-400 mt-1">Personal Portrait</span>
            </div>
          )}

          {/* Restrained subtle dark gradient vignette at the base to ground the image */}
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#0B0F17]/70 via-[#0B0F17]/10 to-transparent"
            aria-hidden="true"
          />

          {/* Refined hairline inner border */}
          <div
            className="absolute inset-0 pointer-events-none rounded-2xl ring-1 ring-inset ring-white/[0.08]"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
}
