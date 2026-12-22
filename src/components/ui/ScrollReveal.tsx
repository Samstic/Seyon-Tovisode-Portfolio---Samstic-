'use client';

import React, { useEffect, useRef, useMemo, type ReactNode, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ScrollReveal.css';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div' | 'span';
  style?: React.CSSProperties;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.35,
  baseRotation = 1.5,
  blurStrength = 2,
  containerClassName = '',
  textClassName = '',
  rotationEnd = 'bottom bottom',
  wordAnimationEnd = 'bottom bottom',
  as: Component = 'div',
  style,
}) => {
  const containerRef = useRef<HTMLElement>(null);

  const isStringContent = typeof children === 'string';

  const splitContent = useMemo(() => {
    if (!isStringContent) return children;
    const text = children as string;
    return text.split(/(\s+)/).map((word, index) => {
      if (word.match(/^\s+$/)) return word;
      return (
        <span className="word" key={index}>
          {word}
        </span>
      );
    });
  }, [children, isStringContent]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return;
    }

    const scroller =
      scrollContainerRef && scrollContainerRef.current ? scrollContainerRef.current : window;

    // Animate container rotation
    const rotTween = gsap.fromTo(
      el,
      { transformOrigin: '0% 50%', rotate: baseRotation },
      {
        ease: 'none',
        rotate: 0,
        scrollTrigger: {
          trigger: el,
          scroller,
          start: 'top bottom',
          end: rotationEnd,
          scrub: 0.6,
        },
      }
    );

    // Animate individual words or direct children
    const wordElements = el.querySelectorAll<HTMLElement>('.word');
    let wordsTween: gsap.core.Tween | null = null;
    let blurTween: gsap.core.Tween | null = null;

    if (wordElements.length > 0) {
      wordsTween = gsap.fromTo(
        wordElements,
        { opacity: baseOpacity, willChange: 'opacity, filter' },
        {
          ease: 'none',
          opacity: 1,
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: 'top bottom-=15%',
            end: wordAnimationEnd,
            scrub: 0.6,
          },
        }
      );

      if (enableBlur) {
        blurTween = gsap.fromTo(
          wordElements,
          { filter: `blur(${blurStrength}px)` },
          {
            ease: 'none',
            filter: 'blur(0px)',
            stagger: 0.04,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: 'top bottom-=15%',
              end: wordAnimationEnd,
              scrub: 0.6,
            },
          }
        );
      }
    } else {
      // Fallback for non-string elements: smooth fade & unblur
      wordsTween = gsap.fromTo(
        el,
        { opacity: baseOpacity },
        {
          ease: 'power2.out',
          opacity: 1,
          scrollTrigger: {
            trigger: el,
            scroller,
            start: 'top bottom-=15%',
            end: wordAnimationEnd,
            scrub: 0.6,
          },
        }
      );
    }

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh()).catch(() => {});

    return () => {
      cancelAnimationFrame(refreshId);
      window.removeEventListener('load', onLoad);
      rotTween.scrollTrigger?.kill();
      rotTween.kill();
      if (wordsTween) {
        wordsTween.scrollTrigger?.kill();
        wordsTween.kill();
      }
      if (blurTween) {
        blurTween.scrollTrigger?.kill();
        blurTween.kill();
      }
    };
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
    isStringContent,
  ]);

  const Tag = Component as any;

  return (
    <Tag ref={containerRef} className={`scroll-reveal ${containerClassName}`} style={style}>
      {isStringContent ? (
        <span className={`scroll-reveal-text ${textClassName}`}>{splitContent}</span>
      ) : (
        splitContent
      )}
    </Tag>
  );
};

export default ScrollReveal;
