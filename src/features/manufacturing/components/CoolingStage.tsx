import { Snowflake } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';

export function CoolingStage() {
  return (
    <Reveal variant="fadeUp" delay={0.16}>
      <Card variant="dark" className="p-6 sm:p-8 space-y-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
          <Snowflake className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          05 · Controlled Fan Cooling
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Gradual air-fan cooling preserves polymer crystallinity and eliminates uncontrolled shrinkage or warping—unlike harsh rapid water quenches—yielding an effortless, stress-free demould.
        </p>
      </Card>
    </Reveal>
  );
}
