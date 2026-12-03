import { Link } from 'react-router-dom';
import { ArrowRight, Flame, Layers, RotateCw, ShieldCheck, Snowflake } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';

const SUMMARY_STEPS = [
  { num: '01', label: 'Material', desc: 'Virgin food-grade LLDPE powder charged at±0.5% tolerance.', icon: Layers },
  { num: '02', label: 'Heat (1× Oven)', desc: 'Single 285°C refractory oven powered by one precision burner.', icon: Flame },
  { num: '03', label: 'Bi-Axial Rotate', desc: 'Arms 1–4 tumble simultaneously on Major & Minor axes.', icon: RotateCw },
  { num: '04', label: 'Cool', desc: 'Dual-bay forced-air cooling prevents warping during cure.', icon: Snowflake },
  { num: '05', label: 'Inspect', desc: 'Ultrasonic wall thickness & hydrostatic leak verification.', icon: ShieldCheck },
];

export function ManufacturingPreview() {
  return (
    <section className="py-20 lg:py-28 bg-slate-100">
      <Container className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal variant="fadeUp">
            <SectionTitle
              eyebrow="How We Manufacture"
              title="The Bi-Axial Rotational Moulding Process"
              subtitle="Our fixed 4-arm turret architecture keeps production continuous across loading, single-oven fusion, and forced-air cooling—producing zero-seam water tanks."
            />
          </Reveal>

          <Reveal variant="fade" delay={0.1}>
            <Link
              to="/manufacturing"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition-colors shrink-0"
            >
              <span>Full 7-Stage Process</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Material -> Heat -> Rotate -> Cool -> Inspect strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SUMMARY_STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.num} variant="fadeUp" delay={idx * 0.06}>
                <div className="h-full rounded-[var(--radius-lg)] bg-white border border-slate-200 p-5 shadow-xs hover:border-sky-300 hover:shadow-[var(--shadow-soft)] transition-all duration-300 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-navy-deep)] font-mono text-xs font-bold text-sky-400">
                      {s.num}
                    </span>
                    <Icon className="h-5 w-5 text-sky-600" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900">{s.label}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
