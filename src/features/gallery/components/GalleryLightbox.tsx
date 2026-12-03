import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '@/types';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChange,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChange((activeIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChange]);

  const current = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/92 backdrop-blur-md p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={() => onChange((activeIndex - 1 + items.length) % items.length)}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Image & Caption */}
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
          >
            <div className="w-full max-h-[72vh] overflow-hidden rounded-[var(--radius-lg)] border border-white/15 bg-slate-900">
              <img
                src={current.image}
                alt={current.title}
                className="w-full max-h-[72vh] object-contain mx-auto"
              />
            </div>
            <div className="text-center max-w-2xl space-y-1">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                {current.category} · {activeIndex + 1} / {items.length}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                {current.title}
              </h3>
              <p className="text-sm text-slate-300">{current.caption}</p>
            </div>
          </motion.div>

          {/* Next */}
          <button
            type="button"
            onClick={() => onChange((activeIndex + 1) % items.length)}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/25 transition-colors cursor-pointer"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
