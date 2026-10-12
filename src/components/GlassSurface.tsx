import React from 'react';

export interface GlassSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'base' | 'elevated' | 'subtle' | 'header';
  rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  interactive?: boolean;
}

export function GlassSurface({
  variant = 'base',
  rounded = 'xl',
  interactive = false,
  className = '',
  children,
  ...props
}: GlassSurfaceProps) {
  const roundedClasses = {
    sm: 'rounded-md',
    md: 'rounded-lg',
    lg: 'rounded-xl',
    xl: 'rounded-2xl',
    '2xl': 'rounded-3xl',
    full: 'rounded-full',
  }[rounded];

  const variantClasses = {
    base: 'bg-white/80 dark:bg-[#101522] border border-slate-200/80 dark:border-white/[0.07] shadow-sm text-slate-800 dark:text-slate-200',
    elevated: 'bg-white dark:bg-[#131B28] border border-slate-200 dark:border-white/[0.09] shadow-md dark:shadow-xl text-slate-800 dark:text-slate-200',
    subtle: 'bg-slate-100/70 dark:bg-[#0E131E]/60 border border-slate-200/60 dark:border-white/[0.05] text-slate-800 dark:text-slate-200',
    header: 'bg-white/90 dark:bg-[#0B0F17]/90 backdrop-blur-md border-b border-slate-200 dark:border-white/[0.08]',
  }[variant];

  const interactiveClasses = interactive
    ? 'transition-all duration-200 hover:border-slate-300 dark:hover:border-white/[0.16] hover:bg-slate-50 dark:hover:bg-[#141C2B]'
    : '';

  return (
    <div
      className={`${variantClasses} ${roundedClasses} ${interactiveClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
