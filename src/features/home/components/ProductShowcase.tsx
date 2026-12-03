import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';
import { ProductCard } from '@/features/products/components/ProductCard';
import { PRODUCTS } from '@/services/companyData';

export function ProductShowcase() {
  const featured = PRODUCTS.slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-[var(--color-background)]">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal variant="fadeUp">
            <SectionTitle
              eyebrow="Our Products"
              title="Water Storage Solutions Designed for Indian Conditions"
              subtitle="Built around your needs — from 200L indoor loft tanks to 5000L 6-layer thermal-insulated rooftop tanks and custom industrial mouldings."
            />
          </Reveal>

          <Reveal variant="fade" delay={0.12}>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-navy-deep)] px-6 py-3 text-sm font-semibold text-white hover:bg-sky-600 transition-colors shrink-0"
            >
              <span>Explore All Products</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featured.map((product, idx) => (
            <Reveal key={product.id} variant="fadeUp" delay={idx * 0.1}>
              <ProductCard product={product} className="h-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
