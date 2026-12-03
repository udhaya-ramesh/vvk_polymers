import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-[var(--shadow-glow-primary)] hover:-translate-y-0.5',
    secondary:
      'bg-white text-[var(--color-navy-deep)] hover:bg-slate-100 shadow-sm hover:-translate-y-0.5',
    outline:
      'border border-white/25 text-white hover:bg-white/10 hover:border-white/50',
    ghost:
      'text-slate-700 hover:bg-slate-100 hover:text-[var(--color-navy-deep)]',
    dark:
      'bg-[var(--color-navy-deep)] text-white hover:bg-slate-800 shadow-md hover:-translate-y-0.5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-[var(--radius-sm)]',
    md: 'px-6 py-3 text-sm md:text-base rounded-[var(--radius-md)]',
    lg: 'px-7 py-3.5 text-base rounded-[var(--radius-md)]',
  };

  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold tracking-tight cursor-pointer select-none',
        'transition-all duration-[var(--transition-fast)] ease-out active:scale-[0.98]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
        'disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
