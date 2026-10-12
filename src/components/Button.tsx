import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      leftIcon,
      rightIcon,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      'group relative overflow-hidden inline-flex items-center justify-center font-sans font-semibold tracking-[0.03em] uppercase transition-all duration-200 motion-spring select-none cursor-pointer focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:outline-none disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]';

    const sizeClasses = {
      sm: 'text-xs px-3.5 py-2 rounded-lg gap-2 min-h-[36px]',
      md: 'text-xs sm:text-sm px-5 py-2.5 rounded-lg sm:rounded-xl gap-2.5 min-h-[42px]',
      lg: 'text-xs sm:text-sm px-6 py-3.5 rounded-xl gap-3 min-h-[48px]',
    }[size];

    const variantClasses = {
      primary:
        'bg-[#1A56DB] text-white shadow-[0_4px_16px_rgba(26,86,219,0.35),inset_0_1px_0_rgba(255,255,255,0.25)] hover:bg-[#2563EB] hover:shadow-[0_8px_24px_rgba(37,99,235,0.45)] border border-[#3B82F6]/30',
      secondary:
        'bg-slate-100 text-slate-800 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 shadow-sm dark:bg-white/[0.06] dark:text-slate-100 dark:hover:bg-white/[0.1] dark:border-white/[0.12] dark:hover:border-white/[0.22] dark:shadow-[0_4px_14px_rgba(0,0,0,0.25)]',
      outline:
        'bg-transparent text-slate-700 hover:text-slate-900 border border-slate-300 hover:border-slate-400 hover:bg-slate-100/60 dark:text-slate-200 dark:hover:text-white dark:border-white/[0.18] dark:hover:border-white/[0.35] dark:hover:bg-white/[0.04]',
      ghost:
        'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.06]',
    }[variant];

    const widthClass = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${widthClass} ${className}`}
        {...props}
      >
        {/* Subtle sheen highlight on hover */}
        <span
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 ease-out"
          aria-hidden="true"
        />

        {leftIcon && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
            {leftIcon}
          </span>
        )}
        <span className="truncate relative z-10">{children}</span>
        {rightIcon && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {rightIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';
