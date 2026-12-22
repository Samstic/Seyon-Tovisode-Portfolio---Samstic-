'use client';

import React, { useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent as ReactPointerEvent } from 'react';
import './HoloCard.css';

export type HoloPreset = 'bursts' | 'stars' | 'shards' | 'cosmos' | 'rainbow' | 'swirl' | 'glitter' | 'gold';

export interface HoloCardProps {
  children?: ReactNode;
  image?: string;
  backImage?: string;
  alt?: string;
  preset?: HoloPreset;
  intensity?: number;
  scale?: number;
  edgeSparkle?: number;
  frame?: number;
  glare?: number;
  foilColor?: string;
  width?: number | string;
  height?: number | string;
  radius?: number;
  tiltMax?: number;
  hoverScale?: number;
  idle?: boolean;
  shadow?: boolean;
  className?: string;
  contentClassName?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

function clamp(val: number, min: number, max: number) {
  return Math.max(min, Math.min(max, val));
}

export const HoloCard: React.FC<HoloCardProps> = ({
  children,
  image,
  backImage,
  alt = '',
  preset = 'shards',
  intensity = 0.65,
  edgeSparkle = 0.6,
  frame = 3,
  glare = 0.4,
  foilColor = '#b8d5ff',
  width = '100%',
  height,
  radius = 16,
  tiltMax = 8,
  hoverScale = 1.02,
  shadow = true,
  className = '',
  contentClassName = '',
  style,
  onClick,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const flippable = Boolean(backImage);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const resetVars = () => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty('--hc-px', '50%');
    el.style.setProperty('--hc-py', '35%');
    el.style.setProperty('--hc-rx', '0deg');
    el.style.setProperty('--hc-ry', '0deg');
    el.style.setProperty('--hc-scale', '1');
  };

  const track = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && e.type === 'pointermove' && !e.buttons) return;
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);

    el.style.setProperty('--hc-px', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--hc-py', `${(py * 100).toFixed(1)}%`);

    if (!prefersReducedMotion) {
      const clampedTilt = clamp(tiltMax, 0, 18);
      const rx = (0.5 - py) * 2 * clampedTilt;
      const ry = (px - 0.5) * 2 * clampedTilt;
      el.style.setProperty('--hc-rx', `${rx.toFixed(2)}deg`);
      el.style.setProperty('--hc-ry', `${ry.toFixed(2)}deg`);
      el.style.setProperty('--hc-scale', String(clamp(hoverScale, 0.95, 1.08)));
    }

    if (!active) setActive(true);
  };

  const leave = () => {
    setActive(false);
    resetVars();
  };

  const toggle = () => {
    if (flippable) setFlipped((value) => !value);
    if (onClick) onClick();
  };

  return (
    <div
      ref={rootRef}
      className={`holo-card ${className}`}
      role={flippable || onClick ? 'button' : undefined}
      tabIndex={flippable || onClick ? 0 : undefined}
      aria-label={alt || undefined}
      aria-pressed={flippable ? flipped : undefined}
      data-preset={preset}
      data-active={active ? 'true' : undefined}
      data-flippable={flippable ? '' : undefined}
      onPointerEnter={track}
      onPointerMove={track}
      onPointerDown={track}
      onPointerLeave={leave}
      onPointerCancel={leave}
      onClick={toggle}
      onKeyDown={(e) => {
        if ((!flippable && !onClick) || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        if (!e.repeat) toggle();
      }}
      style={{
        '--hc-w': typeof width === 'number' ? `${width}px` : width,
        '--hc-radius': `${radius}px`,
        '--hc-intensity': String(clamp(intensity, 0, 1)),
        '--hc-glare': String(clamp(glare, 0, 1)),
        '--hc-edge': String(clamp(edgeSparkle, 0, 1)),
        '--hc-frame': `${Math.max(1, frame)}px`,
        '--hc-foil': foilColor,
        '--hc-turn': flippable && flipped ? '180deg' : '0deg',
        height: typeof height === 'number' ? `${height}px` : height,
        ...style,
      } as CSSProperties}
    >
      {shadow ? <span className="holo-card__shadow" aria-hidden="true" /> : null}
      <div className="holo-card__rotor">
        <div className="holo-card__face holo-card__face--front">
          {image ? <img src={image} alt="" draggable={false} /> : null}
          {children && <div className={`holo-card__content ${contentClassName}`}>{children}</div>}
          <span className="holo-card__foil" aria-hidden="true" />
          <span className="holo-card__glare" aria-hidden="true" />
          <span className="holo-card__edge" aria-hidden="true" />
        </div>
        {flippable ? (
          <div className="holo-card__face holo-card__face--back">
            <img src={backImage} alt="" draggable={false} />
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default HoloCard;
