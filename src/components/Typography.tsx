import React from 'react';

interface DisplayProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'div';
  size?: 'xl' | 'lg' | 'md';
  serif?: boolean;
}

export function Display({
  as: Component = 'h1',
  size = 'lg',
  serif = false,
  className = '',
  children,
  ...props
}: DisplayProps) {
  const sizeClasses = {
    xl: serif
      ? 'text-5xl sm:text-7xl lg:text-8xl font-serif font-normal tracking-[-0.01em] leading-[1.0]'
      : 'text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.05]',
    lg: serif
      ? 'text-4xl sm:text-6xl lg:text-7xl font-serif font-normal tracking-[-0.01em] leading-[1.05]'
      : 'text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] leading-[1.1]',
    md: serif
      ? 'text-3xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-[-0.01em] leading-[1.1]'
      : 'text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] leading-[1.15]',
  }[size];

  return (
    <Component
      className={`text-slate-900 dark:text-slate-100 ${sizeClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: 'h2' | 'h3' | 'h4' | 'h5';
  size?: 'lg' | 'md' | 'sm';
  serif?: boolean;
}

export function Heading({
  as: Component = 'h2',
  size = 'md',
  serif = false,
  className = '',
  children,
  ...props
}: HeadingProps) {
  const sizeClasses = {
    lg: serif
      ? 'text-3xl sm:text-4xl font-serif font-normal tracking-tight leading-snug'
      : 'text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-snug',
    md: serif
      ? 'text-2xl sm:text-3xl font-serif font-normal tracking-tight leading-snug'
      : 'text-xl sm:text-2xl font-semibold tracking-[-0.015em] leading-snug',
    sm: serif
      ? 'text-xl sm:text-2xl font-serif font-normal tracking-tight leading-normal'
      : 'text-lg sm:text-xl font-medium tracking-[-0.01em] leading-normal',
  }[size];

  return (
    <Component
      className={`text-slate-900 dark:text-slate-100 ${sizeClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

interface BodyProps extends React.HTMLAttributes<HTMLParagraphElement> {
  size?: 'lg' | 'md' | 'sm';
  muted?: boolean;
}

export function Body({
  size = 'md',
  muted = false,
  className = '',
  children,
  ...props
}: BodyProps) {
  const sizeClasses = {
    lg: 'text-base sm:text-lg leading-relaxed',
    md: 'text-sm sm:text-base leading-relaxed',
    sm: 'text-xs sm:text-sm leading-normal',
  }[size];

  const colorClass = muted ? 'text-slate-500 dark:text-slate-400' : 'text-slate-700 dark:text-slate-300';

  return (
    <p
      className={`font-sans font-normal ${sizeClasses} ${colorClass} ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

interface LabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: 'md' | 'sm' | 'xs';
  accent?: boolean;
  muted?: boolean;
}

export function Label({
  size = 'sm',
  accent = false,
  muted = false,
  className = '',
  children,
  ...props
}: LabelProps) {
  const sizeClasses = {
    md: 'text-xs sm:text-sm font-semibold tracking-[0.06em] uppercase',
    sm: 'text-[11px] sm:text-xs font-semibold tracking-[0.08em] uppercase',
    xs: 'text-[10px] font-bold tracking-[0.1em] uppercase',
  }[size];

  const colorClass = accent
    ? 'text-[#1A56DB] dark:text-[#60A5FA]'
    : muted
    ? 'text-slate-500 dark:text-slate-400'
    : 'text-slate-600 dark:text-slate-300';

  return (
    <span
      className={`inline-flex items-center font-sans ${sizeClasses} ${colorClass} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
}
