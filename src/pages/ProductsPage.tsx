import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Tabs, type TabOption } from '@/components/ui/Tabs';
import { Accordion, type AccordionItem } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { ProductCard } from '@/features/products/components/ProductCard';
import { CTASection } from '@/features/home/components/CTASection';
import { PRODUCTS } from '@/services/companyData';
import { useDebounce } from '@/hooks/useDebounce';
import { usePageMeta } from '@/utils/seo';
import type { Product } from '@/types';

type CategoryFilter = 'All' | Product['category'];

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'faq-1',
    question: 'Why does Apoorva use Virgin LLDPE instead of recycled plastic?',
    answer:
      'Linear Low-Density Polyethylene (LLDPE) offers superior flowability during bi-axial rotomoulding, high environmental stress-crack resistance (ESCR), and FDA food-grade safety so drinking water stays pure, odour-free, and safe.',
  },
  {
    id: 'faq-2',
    question: 'What is the difference between 3-Layer, 4-Layer, 5-Layer, and 6-Layer tanks?',
    answer:
      'Additional layers add UV-reflective outer skins, carbon-black light barriers to prevent algae growth, and closed-cell foam thermal insulation cores that keep stored water cooler during peak Indian summers.',
  },
  {
    id: 'faq-3',
    question: 'Can VVK Polymers manufacture custom-moulded industrial products?',
    answer:
      'Yes. Beyond Apoorva water tanks (500L–5000L) and loft tanks, we mould chemical storage tanks, insulated cold storage units, defense drop containers, waste bins, and bespoke OEM products using LLDPE, PP, Nylon, PVC, and EVA.',
  },
];

export function ProductsPage() {
  usePageMeta(
    'Apoorva Water Tank Products',
    'Browse Apoorva 3-layer, 4-layer, 5-layer, 6-layer LLDPE overhead water tanks, loft tanks, cold boxes, and custom industrial rotomoulded products.'
  );

  const [category, setCategory] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 200);

  const tabs: TabOption<CategoryFilter>[] = useMemo(
    () => [
      { value: 'All', label: 'All Products', count: PRODUCTS.length },
      {
        value: 'Overhead Tanks',
        label: 'Overhead Tanks',
        count: PRODUCTS.filter((p) => p.category === 'Overhead Tanks').length,
      },
      {
        value: 'Thermal & Multi-Layer',
        label: 'Multi-Layer',
        count: PRODUCTS.filter((p) => p.category === 'Thermal & Multi-Layer').length,
      },
      {
        value: 'Loft & Utility',
        label: 'Loft & Utility',
        count: PRODUCTS.filter((p) => p.category === 'Loft & Utility').length,
      },
      {
        value: 'Industrial & Custom',
        label: 'Industrial & Custom',
        count: PRODUCTS.filter((p) => p.category === 'Industrial & Custom').length,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchCat = category === 'All' || p.category === category;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.layers.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.capacities.some((c) => c.toLowerCase().includes(q));
      return matchCat && matchQuery;
    });
  }, [category, debouncedQuery]);

  return (
    <PageTransition>
      {/* Dark Industrial Header */}
      <section className="bg-[var(--color-navy-deep)] text-white pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="bg-industrial-grid absolute inset-0 opacity-45 pointer-events-none" />
        <Container className="relative z-10 space-y-5">
          <Badge variant="primary">Product Catalogue</Badge>
          <h1 className="heading-h1 text-white max-w-4xl">
            Water Storage Built Around Your Needs.
          </h1>
          <p className="body-text text-slate-300 max-w-2xl">
            Explore our complete range of bi-axial roto-moulded LLDPE water tanks from 200L to 5000L, engineered in Tamil Nadu for residential, commercial, and industrial resilience.
          </p>
        </Container>
      </section>

      {/* Filters & Grid */}
      <section className="py-14 lg:py-20 bg-[var(--color-background)]">
        <Container className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <Tabs options={tabs} value={category} onChange={setCategory} />

            <div className="relative w-full lg:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search capacity (e.g. 1000L) or layer..."
                aria-label="Search products"
                className="w-full rounded-[var(--radius-md)] border border-slate-200 bg-white pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[var(--color-primary)] focus:outline-none focus:ring-2 focus:ring-sky-500/20"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-[var(--radius-lg)] bg-white border border-slate-200 p-12 text-center space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-900">
                No matching products found
              </h2>
              <p className="text-sm text-slate-600">
                Try clearing your search or selecting &quot;All Products&quot;. Need a custom capacity? Contact VVK Polymers directly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((product, idx) => (
                <Reveal key={product.id} variant="fadeUp" delay={idx * 0.05}>
                  <ProductCard product={product} className="h-full" />
                </Reveal>
              ))}
            </div>
          )}

          {/* Product Technical FAQs */}
          <div className="pt-12 max-w-3xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <Badge variant="light">Technical FAQ</Badge>
              <h2 className="heading-h3 text-slate-900">Choosing the Right Apoorva Tank</h2>
            </div>
            <Accordion items={FAQ_ITEMS} />
          </div>
        </Container>
      </section>

      <CTASection />
    </PageTransition>
  );
}
