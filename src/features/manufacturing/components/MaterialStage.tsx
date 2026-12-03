import { Layers } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';

export function MaterialStage() {
  const polymers = [
    { name: 'LLDPE (Primary)', note: 'Standard & multi-layer potable water tanks — superior ESCR & flowability' },
    { name: 'PP & Nylon (PA6 / PA66)', note: 'High-temperature & chemical-resistant industrial mouldings' },
    { name: 'PVC & EVA', note: 'Flexible impact-absorbing custom OEM components' },
  ];

  return (
    <Reveal variant="fadeUp">
      <Card className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 overflow-hidden rounded-[var(--radius-md)] aspect-[4/3]">
          <img
            src="/images/polymer-material.jpg"
            alt="Virgin food-grade LLDPE polymer resin and precision mould dies"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700">
            <Layers className="h-4 w-4" /> Material Science
          </div>
          <h3 className="heading-h3 text-slate-900">
            Virgin LLDPE &amp; Precision Steel Moulds
          </h3>
          <p className="text-slate-600 leading-relaxed">
            Moulds and dies are integral to rotomoulding quality. Paired with Linear Low-Density Polyethylene (LLDPE), our tooling ensures consistent wall thickness, glossy internal hygiene, and exceptional mechanical strength.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {polymers.map((p) => (
              <div key={p.name} className="rounded-xl bg-slate-50 border border-slate-200 p-3.5">
                <div className="font-display text-sm font-bold text-slate-900">{p.name}</div>
                <div className="text-xs text-slate-600 mt-1 leading-relaxed">{p.note}</div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </Reveal>
  );
}
