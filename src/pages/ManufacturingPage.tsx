import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ProcessHero } from '@/features/manufacturing/components/ProcessHero';
import { BiAxialRotomoulding } from '@/features/manufacturing/components/BiAxialRotomoulding';
import { ProcessTimeline } from '@/features/manufacturing/components/ProcessTimeline';
import { MaterialStage } from '@/features/manufacturing/components/MaterialStage';
import { HeatingStage } from '@/features/manufacturing/components/HeatingStage';
import { RotationStage } from '@/features/manufacturing/components/RotationStage';
import { CoolingStage } from '@/features/manufacturing/components/CoolingStage';
import { QualityStage } from '@/features/manufacturing/components/QualityStage';
import { CTASection } from '@/features/home/components/CTASection';
import { usePageMeta } from '@/utils/seo';

export function ManufacturingPage() {
  usePageMeta(
    'Rotomoulding Manufacturing | VVK Polymers',
    'Explore VVK Polymers bi-axial rotational moulding process: virgin LLDPE loading, convection oven heating, dual-axis rotation, controlled fan cooling, and 8-gate QA.'
  );

  return (
    <PageTransition>
      <ProcessHero />

      {/* Interactive Signature Bi-Axial Visualization */}
      <section className="py-16 lg:py-24 bg-slate-100">
        <Container className="space-y-10">
          <SectionTitle
            eyebrow="Interactive Visualization"
            title="Inside the Bi-Axial Rotomoulding Cycle"
            subtitle="Step through the 6-stage polymer transformation from dry virgin LLDPE powder to a seamless, pressure-free monolithic tank."
          />
          <BiAxialRotomoulding />
        </Container>
      </section>

      {/* Scroll-Triggered 7-Stage Connected Process Timeline */}
      <section className="py-16 lg:py-24 bg-[var(--color-background)]">
        <Container className="space-y-12">
          <SectionTitle
            eyebrow="01 → 07 Production Flow"
            title="Seven Disciplined Stages of Tank Creation"
            subtitle="Scroll through each stage to see how VVK Polymers maintains wall consistency and long-term structural integrity."
          />
          <ProcessTimeline />
        </Container>
      </section>

      {/* Material, Thermal & Quality Deep-Dive Cards */}
      <section className="py-16 lg:py-24 bg-white border-t border-slate-200">
        <Container className="space-y-8">
          <MaterialStage />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <HeatingStage />
            <RotationStage />
            <CoolingStage />
          </div>
          <QualityStage />
        </Container>
      </section>

      <CTASection />
    </PageTransition>
  );
}
