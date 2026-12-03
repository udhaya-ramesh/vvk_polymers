import { AnimatedNumber } from '@/components/ui/AnimatedNumber';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { STATS } from '@/services/companyData';

export function StatsSection() {
  return (
    <section className="py-16 lg:py-20 bg-[var(--color-navy-deep)] text-white relative overflow-hidden">
      <div className="bg-industrial-grid absolute inset-0 opacity-40 pointer-events-none" />
      <Container className="relative z-10">
        <Reveal variant="fadeUp">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-[0.24em] text-sky-400">
              Manufacturing With Purpose
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STATS.map((stat, idx) => (
            <Reveal key={stat.id} variant="fadeUp" delay={idx * 0.1}>
              <div className="rounded-[var(--radius-lg)] bg-white/5 border border-white/10 p-8 text-center backdrop-blur-sm">
                <div className="font-display text-5xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-sky-300">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-display text-lg font-semibold text-white mt-3">
                  {stat.label}
                </div>
                <p className="text-sm text-slate-400 mt-1.5">{stat.sublabel}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
