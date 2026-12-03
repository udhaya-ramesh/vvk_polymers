import { cn } from '@/utils/cn';
import { Badge } from './Badge';

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
  className,
}: SectionTitleProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCenter ? 'items-center text-center mx-auto max-w-3xl' : 'items-start max-w-2xl',
        className
      )}
    >
      {eyebrow && (
        <Badge variant={isDark ? 'primary' : 'light'}>{eyebrow}</Badge>
      )}
      <h2
        className={cn(
          'heading-h2 tracking-tight',
          isDark ? 'text-white' : 'text-[var(--color-navy-deep)]'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'body-text',
            isDark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
