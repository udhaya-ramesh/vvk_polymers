import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function Input({ label, error, id, className, ...props }: InputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold text-slate-700">
        {label}
      </label>
      <input
        id={inputId}
        className={cn(
          'w-full rounded-[var(--radius-sm)] border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900',
          'placeholder:text-slate-400 transition-colors duration-[var(--transition-fast)]',
          'focus:border-[var(--color-primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </div>
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function Textarea({ label, error, id, className, ...props }: TextareaProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-');
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="text-sm font-semibold text-slate-700">
        {label}
      </label>
      <textarea
        id={inputId}
        className={cn(
          'w-full rounded-[var(--radius-sm)] border border-slate-200 bg-slate-50 px-4 py-3 text-base text-slate-900',
          'placeholder:text-slate-400 transition-colors duration-[var(--transition-fast)] min-h-[120px] resize-y',
          'focus:border-[var(--color-primary)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500/20',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className
        )}
        {...props}
      />
      {error && <span className="text-xs font-medium text-red-600">{error}</span>}
    </div>
  );
}
