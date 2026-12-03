import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, MessageSquarePlus, ShieldCheck } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { EnquiryForm } from '@/features/contact/components/EnquiryForm';
import { ProductCard } from '@/features/products/components/ProductCard';
import { PRODUCTS } from '@/services/companyData';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/utils/cn';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedCapacity, setSelectedCapacity] = useState(
    product.capacities[Math.min(2, product.capacities.length - 1)]
  );
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  usePageMeta(
    `${product.name} | Apoorva Water Tanks`,
    product.shortDescription
  );

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);
  const activeImg = product.gallery[selectedImage] ?? product.image;

  return (
    <PageTransition>
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[var(--color-background)]">
        <Container className="space-y-12">
          {/* Breadcrumb */}
          <div className="flex items-center justify-between gap-4">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[var(--color-navy-deep)] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to All Products</span>
            </Link>
            <Badge variant="light">{product.category}</Badge>
          </div>

          {/* PDF Section 6: Large Product Image + Thumbnails | Name + Capacity + Material + Construction + Enquire Now */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Gallery */}
            <div className="lg:col-span-6 space-y-4">
              <div className="overflow-hidden rounded-[var(--radius-xl)] bg-white border border-slate-200 shadow-[var(--shadow-soft)] aspect-square">
                <img
                  src={activeImg}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {product.gallery.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={cn(
                      'overflow-hidden rounded-[var(--radius-md)] border-2 aspect-[4/3] bg-white cursor-pointer transition-all',
                      selectedImage === idx
                        ? 'border-[var(--color-primary)] ring-2 ring-sky-500/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    )}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Specification & Conversion Column */}
            <div className="lg:col-span-6 space-y-7">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {product.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-semibold text-sky-800"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {cert}
                    </span>
                  ))}
                </div>
                <h1 className="heading-h2 text-slate-900">{product.name}</h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Capacity Selector */}
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  Select Capacity
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.capacities.map((cap) => (
                    <button
                      key={cap}
                      type="button"
                      onClick={() => setSelectedCapacity(cap)}
                      className={cn(
                        'px-4 py-2 rounded-[var(--radius-sm)] text-sm font-semibold border transition-all cursor-pointer',
                        selectedCapacity === cap
                          ? 'bg-[var(--color-navy-deep)] text-white border-[var(--color-navy-deep)] shadow-sm'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-sky-400'
                      )}
                    >
                      {cap}
                    </button>
                  ))}
                </div>
              </div>

              {/* Key Highlights Card */}
              <div className="rounded-[var(--radius-lg)] bg-white border border-slate-200 divide-y divide-slate-100">
                <div className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="font-medium text-slate-500">Selected Capacity</span>
                  <span className="font-bold text-slate-900">{selectedCapacity}</span>
                </div>
                <div className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="font-medium text-slate-500">Material</span>
                  <span className="font-bold text-slate-900">{product.material}</span>
                </div>
                <div className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="font-medium text-slate-500">Construction</span>
                  <span className="font-bold text-slate-900">{product.layers}</span>
                </div>
                <div className="flex items-center justify-between px-5 py-3.5 text-sm">
                  <span className="font-medium text-slate-500">Available Colours</span>
                  <div className="flex items-center gap-2">
                    {product.colors.map((c) => (
                      <span
                        key={c.name}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700"
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-slate-300"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Enquire CTA */}
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={() => setEnquiryOpen(true)}>
                  <MessageSquarePlus className="h-5 w-5" />
                  <span>Enquire Now · {selectedCapacity}</span>
                </Button>
                <Link
                  to="/manufacturing"
                  className="inline-flex items-center justify-center rounded-[var(--radius-md)] border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  See How It&apos;s Moulded
                </Link>
              </div>

              {/* Full Technical Specs & Applications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div className="space-y-2.5">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
                    Technical Specifications
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {product.specs.map((spec) => (
                      <li key={spec.label}>
                        <span className="font-semibold text-slate-800">{spec.label}:</span>{' '}
                        {spec.value}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h2 className="font-display text-sm font-bold uppercase tracking-wider text-slate-900">
                    Ideal Applications
                  </h2>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {product.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-600 mt-0.5" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="pt-14 border-t border-slate-200 space-y-8">
            <h2 className="heading-h3 text-slate-900">More Storage Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Modal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        title={`Enquire: ${product.name}`}
      >
        <EnquiryForm defaultRequirement={`${product.name} (${selectedCapacity})`} />
      </Modal>
    </PageTransition>
  );
}
