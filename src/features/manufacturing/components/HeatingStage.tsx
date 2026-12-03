import { Flame } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';

export function HeatingStage() {
  return (
    <Reveal variant="fadeUp">
      <Card variant="dark" className="p-6 sm:p-8 space-y-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
          <Flame className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          03 · Precision Oven Heating
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Time inside the convection oven is critical: too short leaves unmelted micro-bubbles; too long degrades polymer impact strength. Automated thermal soak curves lock in peak wall density.
        </p>
      </Card>
    </Reveal>
  );
}
