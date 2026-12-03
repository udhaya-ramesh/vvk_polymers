import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: 'light' | 'dark' | 'glass';
  hoverable?: boolean;
}

export function Card({
  children,
  variant = 'light',
  hoverable = false,
  className,
  ...props
}: CardProps) {
  const variants = {
    light:
      'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] shadow-[var(--shadow-soft)]',
    dark:
      'bg-[var(--color-navy-surface)] border border-[var(--color-border-dark)] text-[var(--color-text-inverse)]',
    glass:
      'bg-white/10 backdrop-blur-md border border-white/15 text-white',
  };

  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] transition-all duration-[var(--transition-normal)] ease-out',
        variants[variant],
        hoverable && 'hover:-translate-y-2 hover:shadow-[var(--shadow-card-hover)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
