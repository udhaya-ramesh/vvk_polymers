import { PageTransition } from '@/components/layout/PageTransition';
import { Hero } from '@/features/home/components/Hero';
import { ProductShowcase } from '@/features/home/components/ProductShowcase';
import { WhyApoorva } from '@/features/home/components/WhyApoorva';
import { StatsSection } from '@/features/home/components/StatsSection';
import { ManufacturingPreview } from '@/features/home/components/ManufacturingPreview';
import { QualitySection } from '@/features/home/components/QualitySection';
import { AboutPreview } from '@/features/home/components/AboutPreview';
import { GalleryPreview } from '@/features/home/components/GalleryPreview';
import { CTASection } from '@/features/home/components/CTASection';
import { usePageMeta } from '@/utils/seo';

export function HomePage() {
  usePageMeta(
    'Apoorva Water Tanks | Premium Roto Moulded Water Tanks',
    'Engineered for Water. Built to Last. Premium bi-axial roto-moulded LLDPE water storage tanks manufactured by VVK Polymers in Thanjavur, Tamil Nadu.'
  );

  return (
    <PageTransition>
      <Hero />
      <ProductShowcase />
      <WhyApoorva />
      <StatsSection />
      <ManufacturingPreview />
      <QualitySection />
      <AboutPreview />
      <GalleryPreview />
      <CTASection />
    </PageTransition>
  );
}
