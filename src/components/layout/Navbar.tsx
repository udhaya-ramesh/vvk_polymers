import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, PhoneCall } from 'lucide-react';
import { useScroll } from '@/hooks/useScroll';
import { cn } from '@/utils/cn';
import { Container } from '@/components/ui/Container';
import apoorvaLogo from '@/assets/logos/apoorva-mark.svg';

const NAV_LINKS = [
  { to: '/products', label: 'Products' },
  { to: '/manufacturing', label: 'Manufacturing' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
];

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

export function Navbar({ onOpenMobileMenu }: NavbarProps) {
  const { isScrolled } = useScroll(50);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // On inner light-hero pages or when scrolled, keep strong contrast
  const solidGlass = isScrolled || !isHome;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-40 transition-all duration-[var(--transition-normal)] ease-out',
        isScrolled ? 'h-[68px]' : 'h-[88px]',
        solidGlass
          ? 'glass-nav border-b border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.2)]'
          : 'bg-transparent'
      )}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-sky-400 rounded-lg"
        >
          <img
            src={apoorvaLogo}
            alt="Apoorva Water Tanks mark"
            className="h-10 w-10 rounded-xl shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg sm:text-xl font-bold tracking-wider text-white">
              APOORVA
            </span>
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-sky-400 mt-0.5">
              Water Tanks
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-colors duration-[var(--transition-fast)]',
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className={cn(
              'hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-[var(--transition-fast)]',
              'bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-dark)] shadow-[var(--shadow-glow-primary)]'
            )}
          >
            <PhoneCall className="h-4 w-4" />
            <span>Contact</span>
          </Link>

          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </Container>
    </header>
  );
}
