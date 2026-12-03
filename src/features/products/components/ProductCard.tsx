import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquarePlus } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/utils/cn';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-[var(--radius-lg)] bg-white border border-slate-200',
        'shadow-[var(--shadow-soft)] transition-all duration-[var(--transition-normal)] ease-out',
        'hover:-translate-y-2 hover:shadow-[var(--shadow-card-hover)] hover:border-sky-200',
        className
      )}
    >
      {/* Image stage — hover scale 1.00 -> 1.06 */}
      <Link
        to={`/products/${product.slug}`}
        className="relative aspect-[4/3] overflow-hidden bg-slate-100 block"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          <Badge variant="navy">{product.capacityLabel}</Badge>
        </div>
        <div className="absolute top-3.5 right-3.5">
          <span className="rounded-full bg-white/90 backdrop-blur-sm px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
            {product.layers}
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="text-xs font-semibold uppercase tracking-wider text-sky-700">
          {product.category}
        </div>
        <h3 className="font-display text-xl font-bold text-slate-900 mt-1">
          <Link to={`/products/${product.slug}`} className="hover:text-sky-700 transition-colors">
            {product.name}
          </Link>
        </h3>
        <p className="text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
          {product.shortDescription}
        </p>

        {/* Color dots */}
        <div className="mt-4 flex items-center gap-2">
          <span className="text-xs font-medium text-slate-500">Finishes:</span>
          <div className="flex items-center gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="h-4 w-4 rounded-full border border-slate-300 shadow-xs"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-navy-deep)] hover:text-[var(--color-primary-dark)] transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>

          {/* Enquiry action fades in on hover (always visible on touch devices) */}
          <Link
            to={`/contact?product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3.5 py-1.5 text-xs font-semibold text-sky-700 hover:bg-sky-600 hover:text-white transition-all duration-300 opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" />
            <span>Enquire</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
