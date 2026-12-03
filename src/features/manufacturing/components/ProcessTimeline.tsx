import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { MANUFACTURING_STAGES } from '@/services/companyData';
import { cn } from '@/utils/cn';

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      {/* Vertical Connected Stages (01 -> 07) */}
      <div className="lg:col-span-7 relative space-y-4">
        {MANUFACTURING_STAGES.map((stage, idx) => {
          const isActive = idx === activeIndex;
          const isPast = idx < activeIndex;

          return (
            <motion.div
              key={stage.id}
              onViewportEnter={() => setActiveIndex(idx)}
              viewport={{ amount: 0.65 }}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                'relative pl-14 pr-6 py-6 rounded-[var(--radius-lg)] border transition-all duration-300 cursor-pointer',
                isActive
                  ? 'bg-white border-sky-400 shadow-[var(--shadow-card-hover)]'
                  : 'bg-white/70 border-slate-200 hover:bg-white'
              )}
            >
              {/* Connecting vertical line */}
              {idx < MANUFACTURING_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={cn(
                    'absolute left-[26px] top-[52px] -bottom-4 w-[2px] transition-colors duration-300',
                    isPast || isActive ? 'bg-[var(--color-primary)]' : 'bg-slate-200'
                  )}
                />
              )}

              {/* Step Node */}
              <div
                className={cn(
                  'absolute left-3.5 top-6 flex h-7 w-7 items-center justify-center rounded-full text-xs font-mono font-bold transition-all duration-300',
                  isActive
                    ? 'bg-[var(--color-primary)] text-white ring-4 ring-sky-500/20 scale-110'
                    : isPast
                    ? 'bg-[var(--color-navy-deep)] text-white'
                    : 'bg-slate-200 text-slate-600'
                )}
              >
                {stage.step}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900">
                  {stage.title}
                </h3>
                <span className="rounded-full bg-sky-50 border border-sky-200 px-3 py-0.5 text-xs font-semibold text-sky-700">
                  {stage.keyMetric}
                </span>
              </div>
              <p className="text-sm font-medium text-sky-700 mt-0.5">{stage.subtitle}</p>
              <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                {stage.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Sticky Active Stage Detail Panel */}
      <div className="lg:col-span-5 lg:sticky lg:top-28">
        <div className="rounded-[var(--radius-xl)] bg-[var(--color-navy-deep)] text-white p-7 sm:p-8 border border-white/10 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-sky-400">
              Active Stage {MANUFACTURING_STAGES[activeIndex].step} / 07
            </span>
            <span className="rounded-full bg-amber-500/15 border border-amber-400/30 px-3 py-1 text-xs font-semibold text-amber-300">
              {MANUFACTURING_STAGES[activeIndex].keyMetric}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="font-display text-2xl sm:text-3xl font-bold">
              {MANUFACTURING_STAGES[activeIndex].title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {MANUFACTURING_STAGES[activeIndex].description}
            </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-white/10">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Engineering Controls
            </div>
            {MANUFACTURING_STAGES[activeIndex].detailPoints.map((pt) => (
              <div key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          {/* Stage progress dots */}
          <div className="flex items-center gap-1.5 pt-2">
            {MANUFACTURING_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Jump to stage ${s.step}`}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 cursor-pointer',
                  idx === activeIndex ? 'w-8 bg-sky-400' : 'w-2 bg-white/20 hover:bg-white/40'
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
