import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { COMPANY_INFO } from '@/services/companyData';

export function ProcessHero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-navy-deep)] pt-32 pb-20 lg:pt-40 lg:pb-24 text-white">
      <div className="bg-industrial-grid absolute inset-0 opacity-50 pointer-events-none" />
      <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-sky-500/15 blur-[110px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Reveal variant="fadeUp">
              <Badge variant="primary">VVK Polymers · Thanjavur Plant</Badge>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.08}>
              <h1 className="heading-h1 text-white">
                Manufacturing{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-200">
                  Precision
                </span>{' '}
                at Every Axis.
              </h1>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.14}>
              <p className="body-text text-slate-300 max-w-2xl">
                Rotational moulding is a high-temperature, low-pressure plastic-forming process using heat and bi-axial angular rotation to produce seamless, stress-free hollow tanks. Explore our 7-stage manufacturing discipline.
              </p>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.2}>
              <div className="flex flex-wrap gap-3 pt-2">
                {COMPANY_INFO.certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-xl bg-white/5 border border-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-slate-200"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal variant="scale" delay={0.16}>
              <div className="relative rounded-[var(--radius-xl)] overflow-hidden border border-white/15 shadow-2xl aspect-[4/3]">
                <img
                  src="/images/factory-rotomoulding.jpg"
                  alt="VVK Polymers bi-axial rotational moulding floor"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200">
                  <span className="font-semibold">Bi-Axial Rotomoulding Bay</span>
                  <span className="font-mono text-sky-300">Budalur, Thanjavur</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
