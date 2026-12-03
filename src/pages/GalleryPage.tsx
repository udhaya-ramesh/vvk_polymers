import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Tabs, type TabOption } from '@/components/ui/Tabs';
import { GalleryLightbox } from '@/features/gallery/components/GalleryLightbox';
import { CTASection } from '@/features/home/components/CTASection';
import { GALLERY_ITEMS } from '@/services/companyData';
import { usePageMeta } from '@/utils/seo';
import { cn } from '@/utils/cn';
import type { GalleryItem } from '@/types';

type GalleryCategory = 'All' | GalleryItem['category'];

export function GalleryPage() {
  usePageMeta(
    'Gallery | Apoorva Water Tanks — VVK Polymers',
    'Visual tour of VVK Polymers rotational moulding plant, virgin LLDPE resin lab, and Apoorva multi-layer water storage tanks.'
  );

  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const tabs: TabOption<GalleryCategory>[] = useMemo(
    () => [
      { value: 'All', label: 'All Media', count: GALLERY_ITEMS.length },
      {
        value: 'Factory',
        label: 'Factory',
        count: GALLERY_ITEMS.filter((i) => i.category === 'Factory').length,
      },
      {
        value: 'Products',
        label: 'Products',
        count: GALLERY_ITEMS.filter((i) => i.category === 'Products').length,
      },
      {
        value: 'Process',
        label: 'Process',
        count: GALLERY_ITEMS.filter((i) => i.category === 'Process').length,
      },
    ],
    []
  );

  const visibleItems = useMemo(
    () =>
      filter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === filter),
    [filter]
  );

  return (
    <PageTransition>
      <section className="bg-[var(--color-navy-deep)] text-white pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="bg-industrial-grid absolute inset-0 opacity-45 pointer-events-none" />
        <Container className="relative z-10 space-y-5">
          <Badge variant="primary">Factory / Products / Process</Badge>
          <h1 className="heading-h1 text-white">Inside VVK Polymers.</h1>
          <p className="body-text text-slate-300 max-w-2xl">
            Click any image to open the interactive lightbox with keyboard arrow navigation.
          </p>
        </Container>
      </section>

      <section className="py-14 lg:py-20 bg-[var(--color-background)]">
        <Container className="space-y-10">
          <Tabs
            options={tabs}
            value={filter}
            onChange={(val) => {
              setFilter(val);
              setLightboxIdx(null);
            }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[260px]">
            {visibleItems.map((item, idx) => {
              const isLarge = idx % 3 === 0;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className={cn(
                    'group relative overflow-hidden rounded-[var(--radius-lg)] bg-white border border-slate-200 text-left shadow-sm cursor-pointer',
                    isLarge ? 'lg:col-span-2' : 'lg:col-span-1'
                  )}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                  <div className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-4 w-4" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                      {item.category}
                    </span>
                    <h2 className="font-display text-lg font-bold mt-0.5">{item.title}</h2>
                    <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{item.caption}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      <GalleryLightbox
        items={visibleItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={setLightboxIdx}
      />

      <CTASection />
    </PageTransition>
  );
}
