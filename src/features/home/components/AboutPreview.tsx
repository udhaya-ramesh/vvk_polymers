import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { ParallaxImage } from '@/components/ui/ParallaxImage';
import { Badge } from '@/components/ui/Badge';
import { COMPANY_INFO } from '@/services/companyData';

export function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50 border-t border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <ParallaxImage
              src="/images/factory-rotomoulding.jpg"
              alt="VVK Polymers manufacturing facility in Thanjavur, Tamil Nadu"
              className="aspect-[4/3] shadow-xl border border-slate-200"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Reveal variant="fadeUp">
              <Badge variant="light">About Us · VVK Polymers</Badge>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.08}>
              <h2 className="heading-h2 text-slate-900">
                Manufactured at the House of VVK Polymers in Tamil Nadu.
              </h2>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.14}>
              <p className="body-text text-slate-600">
                {COMPANY_INFO.aboutSummary}
              </p>
              <p className="body-text text-slate-600 mt-4">
                Beyond domestic overhead and loft tanks, our Thanjavur plant produces insulated cold storage units, defense drop containers, waste bins, and bespoke custom-moulded industrial solutions across South India.
              </p>
            </Reveal>
            <Reveal variant="fadeUp" delay={0.2}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-navy-deep)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-sky-600 transition-colors"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600">
                  <MapPin className="h-4 w-4 text-sky-600" />
                  Budalur, Thanjavur
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
