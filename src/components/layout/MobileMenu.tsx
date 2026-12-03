import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import apoorvaLogo from '@/assets/logos/apoorva-mark.svg';
import { COMPANY_INFO } from '@/services/companyData';

const MOBILE_LINKS = [
  { to: '/', label: 'HOME' },
  { to: '/products', label: 'PRODUCTS' },
  { to: '/manufacturing', label: 'MANUFACTURING' },
  { to: '/about', label: 'ABOUT' },
  { to: '/gallery', label: 'GALLERY' },
  { to: '/contact', label: 'CONTACT' },
];

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const location = useLocation();

  useEffect(() => {
    onClose();
  }, [location.pathname, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-[var(--color-navy-deep)] text-white md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Top Bar */}
          <div className="flex h-[80px] items-center justify-between px-5 border-b border-white/10">
            <Link to="/" onClick={onClose} className="flex items-center gap-3">
              <img src={apoorvaLogo} alt="Apoorva logo" className="h-9 w-9 rounded-xl" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg font-bold tracking-wider">APOORVA</span>
                <span className="text-[10px] tracking-[0.18em] uppercase text-sky-400">
                  Water Tanks
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Comfortable Touch Targets */}
          <nav className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-center gap-2">
            {MOBILE_LINKS.map((item, idx) => {
              const active = location.pathname === item.to;
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + idx * 0.04, duration: 0.28 }}
                >
                  <Link
                    to={item.to}
                    onClick={onClose}
                    className={cn(
                      'flex items-center justify-between rounded-2xl px-4 py-4 font-display text-2xl font-bold tracking-wide transition-colors',
                      active
                        ? 'bg-sky-500/15 text-sky-400'
                        : 'text-slate-100 hover:bg-white/5'
                    )}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-5 w-5 opacity-50" />
                  </Link>
                </motion.div>
              );
            })}
          </nav>

          {/* Primary Bottom Action */}
          <div className="p-6 border-t border-white/10 space-y-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <Link
              to="/contact"
              onClick={onClose}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--color-primary)] py-4 font-display text-base font-bold tracking-wider text-white shadow-[var(--shadow-glow-primary)]"
            >
              ENQUIRE NOW <ArrowRight className="h-5 w-5" />
            </Link>
            <p className="text-center text-xs text-slate-400">
              {COMPANY_INFO.manufacturer} · {COMPANY_INFO.phones[0]}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
