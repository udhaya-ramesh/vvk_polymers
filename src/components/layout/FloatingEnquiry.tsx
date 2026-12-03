import { Link, useLocation } from 'react-router-dom';
import { MessageSquarePlus } from 'lucide-react';
import { useScroll } from '@/hooks/useScroll';
import { cn } from '@/utils/cn';

export function FloatingEnquiry() {
  const { isScrolled } = useScroll(260);
  const location = useLocation();

  // Hide on Contact page where the enquiry form is already front-and-center
  if (location.pathname === '/contact') return null;

  return (
    <>
      {/* Desktop subtle floating pill */}
      <Link
        to="/contact"
        aria-label="Enquire Now"
        className={cn(
          'hidden md:inline-flex fixed bottom-7 right-7 z-30 items-center gap-2.5 rounded-full',
          'bg-[var(--color-navy-deep)]/90 backdrop-blur-md text-white border border-sky-400/30',
          'px-5 py-3 text-sm font-semibold shadow-2xl transition-all duration-300',
          'hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:-translate-y-0.5',
          isScrolled ? 'opacity-100 translate-y-0' : 'opacity-90 translate-y-0'
        )}
      >
        <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
        <span>Enquire Now</span>
        <MessageSquarePlus className="h-4 w-4 text-sky-300" />
      </Link>

      {/* Mobile fixed bottom enquiry bar respecting safe-area spacing */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 border-t border-white/10 bg-[var(--color-navy-deep)]/95 backdrop-blur-md px-4 pt-2.5 pb-[calc(0.65rem+env(safe-area-inset-bottom))]">
        <Link
          to="/contact"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] py-3 text-sm font-bold text-white shadow-[var(--shadow-glow-primary)]"
        >
          <MessageSquarePlus className="h-4 w-4" />
          <span>Enquire Now · Get Tank Quote</span>
        </Link>
      </div>
    </>
  );
}
