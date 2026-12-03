import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Reveal } from '@/components/ui/Reveal';
import { GALLERY_ITEMS } from '@/services/companyData';
import { GalleryLightbox } from '@/features/gallery/components/GalleryLightbox';
import { cn } from '@/utils/cn';

export function GalleryPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const previewItems = GALLERY_ITEMS.slice(0, 6);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <Reveal variant="fadeUp">
            <SectionTitle
              eyebrow="Factory / Products / Process"
              title="Inside VVK Polymers"
              subtitle="Explore our Thanjavur rotomoulding plant, virgin LLDPE materials, and finished water storage product range."
            />
          </Reveal>

          <Reveal variant="fade" delay={0.1}>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-[var(--color-navy-deep)] hover:text-white transition-colors"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Alternating asymmetric bento grid: [LARGE][small][small] */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[240px]">
          {previewItems.map((item, idx) => {
            const isLarge = idx === 0 || idx === 3;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'group relative overflow-hidden rounded-[var(--radius-lg)] bg-slate-100 border border-slate-200 text-left cursor-pointer',
                  isLarge ? 'lg:col-span-2' : 'lg:col-span-1'
                )}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[11px] font-bold uppercase tracking-widest text-sky-300">
                    {item.category}
                  </div>
                  <div className="font-display text-base sm:text-lg font-bold mt-0.5">
                    {item.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </Container>

      <GalleryLightbox
        items={previewItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChange={setActiveIndex}
      />
    </section>
  );
}
