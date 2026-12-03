import { ShieldCheck } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { QUALITY_PROCESS } from '@/services/companyData';

export function QualityStage() {
  return (
    <Reveal variant="fadeUp">
      <Card className="p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-sky-700">
              <ShieldCheck className="h-4 w-4" /> Quality Isn&apos;t a Feature. It&apos;s Our Process.
            </div>
            <h3 className="heading-h3 text-slate-900 mt-1">
              8-Gate Factory Quality Protocol
            </h3>
          </div>
          <span className="inline-flex items-center rounded-full bg-slate-900 text-white px-4 py-1.5 text-xs font-semibold">
            ISO · FDA · ISI Benchmarks
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {QUALITY_PROCESS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2 hover:border-sky-300 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-sky-700">{item.step}</span>
                <span className="text-[11px] font-semibold text-slate-500">{item.standard}</span>
              </div>
              <h4 className="font-display text-base font-bold text-slate-900">{item.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </Card>
    </Reveal>
  );
}
