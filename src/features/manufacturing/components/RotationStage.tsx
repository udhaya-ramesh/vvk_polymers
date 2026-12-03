import { RotateCw } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';

export function RotationStage() {
  return (
    <Reveal variant="fadeUp" delay={0.08}>
      <Card variant="dark" className="p-6 sm:p-8 space-y-4">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/20 text-sky-400">
          <RotateCw className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold text-white">
          04 · Dual-Axis Orbital Tumbling
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Simultaneous rotation across two perpendicular axes at calibrated speed ratios prevents powder pooling and produces uniform, seamless walls across heavy-duty ribs and dome curves.
        </p>
      </Card>
    </Reveal>
  );
}
