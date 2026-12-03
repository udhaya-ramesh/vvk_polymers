import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  variant?: 'primary' | 'navy' | 'light' | 'amber' | 'outline';
  className?: string;
}

export function Badge({ children, variant = 'primary', className }: BadgeProps) {
  const variants = {
    primary: 'bg-sky-500/15 text-sky-400 border border-sky-400/25',
    navy: 'bg-slate-900 text-white border border-slate-800',
    light: 'bg-sky-50 text-sky-700 border border-sky-200',
    amber: 'bg-amber-500/15 text-amber-400 border border-amber-400/30',
    outline: 'bg-transparent text-slate-600 border border-slate-300',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
