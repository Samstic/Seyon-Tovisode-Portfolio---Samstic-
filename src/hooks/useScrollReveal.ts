import { useEffect, useRef, useState } from 'react';

export type RevealVariant =
  | 'fade-up'
  | 'mask-up'
  | 'mask-down'
  | 'slide-left'
  | 'slide-right'
  | 'scale-in'
  | 'clip-left'
  | 'clip-right'
  | 'clip-circle'
  | 'curtain';

export interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delayMs?: number;
}

export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const {
    threshold = 0.15,
    rootMargin = '0px 0px -60px 0px',
    triggerOnce = false,
  } = options;

  const elementRef = useRef<T | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Check prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsRevealed(true);
      setScrollProgress(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            if (triggerOnce) {
              observer.unobserve(el);
            }
          } else if (!triggerOnce) {
            // Can gracefully reset if scrolling backwards past it
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight) {
              setIsRevealed(false);
            }
          }
        });
      },
      {
        threshold: [0, threshold, 0.5, 1],
        rootMargin,
      }
    );

    observer.observe(el);

    // Scroll progress measurement relative to element in viewport
    const calculateProgress = () => {
      if (!elementRef.current) return;
      const rect = elementRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Range: from when bottom enters viewport to when top leaves viewport
      const totalDist = viewportHeight + rect.height;
      const currentDist = viewportHeight - rect.top;
      const raw = currentDist / totalDist;
      const clamped = Math.min(Math.max(raw, 0), 1);
      setScrollProgress(clamped);
    };

    window.addEventListener('scroll', calculateProgress, { passive: true });
    calculateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', calculateProgress);
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { elementRef, isRevealed, scrollProgress };
}
