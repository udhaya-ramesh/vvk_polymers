import { Link } from 'react-router-dom';
import { ArrowRight, Award, Compass, Cpu, Layers, ShieldCheck } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Reveal } from '@/components/ui/Reveal';
import { StatsSection } from '@/features/home/components/StatsSection';
import { QualitySection } from '@/features/home/components/QualitySection';
import { CTASection } from '@/features/home/components/CTASection';
import { COMPANY_INFO } from '@/services/companyData';
import { usePageMeta } from '@/utils/seo';

const STORY_CHAPTERS = [
  {
    tag: '01 · About Apoorva',
    title: 'Elite Water Storage Across South India',
    body: 'Brand Apoorva is an elite-variant, premium quality roto-moulded water storage tank line produced using Linear Low-Density Polyethylene (LLDPE). With a strong sales network across South India and headquarters in Thanjavur, Apoorva is trusted by homeowners, builders, and institutions.',
    icon: Award,
  },
  {
    tag: '02 · VVK Polymers',
    title: 'The Manufacturing House in Tamil Nadu',
    body: 'Manufactured at the House of VVK Polymers in Budalur, Thanjavur, our facility combines modern bi-axial rotational moulding lines with bespoke tooling for water tanks, cold storage units, defense drop containers, waste bins, and industrial OEM parts.',
    icon: Layers,
  },
  {
    tag: '03 · Our Technology',
    title: 'Bi-Axial Rotomoulding & Precision Dies',
    body: 'Rotational moulding is a high-temperature, low-pressure forming technology that tumbles molten polymer across two perpendicular axes. While each cycle takes longer than injection moulding, it produces large, seamless hollow tanks with minimal material waste.',
    icon: Cpu,
  },
  {
    tag: '04 · Our Material & Quality',
    title: 'Virgin LLDPE · ISO, FDA & ISI Standards',
    body: 'We select virgin food-grade LLDPE for its superior flowability, mechanical toughness, and chemical resistance—and also support PP, Nylon (PA6/PA66), PVC, and EVA for specialized industrial mouldings, backed by ISO, FDA, and ISI certifications.',
    icon: ShieldCheck,
  },
];

export function AboutPage() {
  usePageMeta(
    'About Apoorva | VVK Polymers',
    'Manufacturing Better Water Storage Solutions. Learn the story of Apoorva Water Tanks and VVK Polymers in Thanjavur, Tamil Nadu.'
  );

  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-[var(--color-navy-deep)] text-white pt-32 pb-20 lg:pt-40 lg:pb-24 relative overflow-hidden">
        <div className="bg-industrial-grid absolute inset-0 opacity-50 pointer-events-none" />
        <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge variant="primary">About Apoorva · VVK Polymers</Badge>
            <h1 className="heading-h1 text-white">
              Manufacturing Better Water Storage Solutions.
            </h1>
            <p className="body-text text-slate-300 max-w-2xl">
              {COMPANY_INFO.aboutSummary}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/manufacturing"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-dark)] transition-colors"
              >
                <span>Explore Our Process</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <span>Browse Products</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[var(--radius-xl)] border border-white/15 shadow-2xl aspect-[4/3]">
              <img
                src="/images/factory-rotomoulding.jpg"
                alt="VVK Polymers manufacturing plant"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Story Flow: About Apoorva -> VVK Polymers -> Story -> Technology -> Material -> Quality -> Vision */}
      <section className="py-20 lg:py-24 bg-[var(--color-background)]">
        <Container className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const Icon = chapter.icon;
              return (
                <Reveal key={chapter.tag} variant="fadeUp" delay={idx * 0.08}>
                  <Card className="p-8 h-full space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-widest text-sky-700">
                        {chapter.tag}
                      </span>
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      {chapter.title}
                    </h2>
                    <p className="text-slate-600 leading-relaxed">{chapter.body}</p>
                  </Card>
                </Reveal>
              );
            })}
          </div>

          {/* Our Vision */}
          <Reveal variant="scale">
            <Card variant="dark" className="p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400">
                  <Compass className="h-4 w-4" /> 05 · Our Vision
                </div>
                <h2 className="heading-h3 text-white">
                  Setting the Benchmark for Safe, Sustainable Water Storage Across India
                </h2>
                <p className="text-slate-300 leading-relaxed">
                  VVK Polymers continues to invest in precision rotomoulding dies, multi-layer thermal barrier engineering, and zero-waste production workflows so every home and industry can rely on clean, long-lasting water storage.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] bg-white px-7 py-4 text-sm font-bold text-[var(--color-navy-deep)] hover:bg-sky-50 transition-colors shrink-0"
              >
                <span>Partner With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Card>
          </Reveal>
        </Container>
      </section>

      <StatsSection />
      <QualitySection />
      <CTASection />
    </PageTransition>
  );
}
