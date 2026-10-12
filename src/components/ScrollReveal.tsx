import React from 'react';
import { useScrollReveal, RevealVariant } from '../hooks/useScrollReveal';

export interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  tag?: keyof React.JSX.IntrinsicElements;
}

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  className = '',
  threshold = 0.1,
  rootMargin = '0px 0px -40px 0px',
  triggerOnce = false,
  tag = 'div',
}: ScrollRevealProps) {
  const { elementRef, isRevealed } = useScrollReveal({
    threshold,
    rootMargin,
    triggerOnce,
  });

  const getVariantClass = () => {
    if (!isRevealed) {
      switch (variant) {
        case 'fade-up':
          return 'opacity-0 translate-y-6';
        case 'mask-up':
          return 'opacity-0 [clip-path:inset(100%_0_0_0)] translate-y-6';
        case 'mask-down':
          return 'opacity-0 [clip-path:inset(0_0_100%_0)] -translate-y-6';
        case 'slide-left':
          return 'opacity-0 -translate-x-8';
        case 'slide-right':
          return 'opacity-0 translate-x-8';
        case 'scale-in':
          return 'opacity-0 scale-95';
        case 'clip-left':
          return 'opacity-0 [clip-path:inset(0_100%_0_0_round_12px)] scale-[0.98] -translate-x-4';
        case 'clip-right':
          return 'opacity-0 [clip-path:inset(0_0_0_100%_round_12px)] scale-[0.98] translate-x-4';
        case 'clip-circle':
          return 'opacity-0 [clip-path:circle(0%_at_50%_50%)] scale-90';
        case 'curtain':
          return 'opacity-0 [clip-path:polygon(0_0,100%_0,100%_0,0_0)]';
        default:
          return 'opacity-0 translate-y-6';
      }
    }

    switch (variant) {
      case 'fade-up':
        return 'opacity-100 translate-y-0';
      case 'mask-up':
      case 'mask-down':
        return 'opacity-100 [clip-path:inset(0_0_0_0)] translate-y-0';
      case 'slide-left':
      case 'slide-right':
        return 'opacity-100 translate-x-0';
      case 'scale-in':
        return 'opacity-100 scale-100';
      case 'clip-left':
      case 'clip-right':
        return 'opacity-100 [clip-path:inset(0_0_0_0_round_12px)] scale-100 translate-x-0';
      case 'clip-circle':
        return 'opacity-100 [clip-path:circle(100%_at_50%_50%)] scale-100';
      case 'curtain':
        return 'opacity-100 [clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]';
      default:
        return 'opacity-100 translate-y-0';
    }
  };

  const Component = tag as any;

  return (
    <Component
      ref={elementRef}
      style={{
        transitionDelay: `${delayMs}ms`,
        transitionDuration: '650ms',
      }}
      className={`transition-all motion-spring transform-gpu will-change-[transform,opacity,clip-path] ${getVariantClass()} ${className}`}
    >
      {children}
    </Component>
  );
}
