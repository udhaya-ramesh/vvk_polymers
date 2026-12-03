import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { COMPANY_INFO } from '@/services/companyData';
import apoorvaLogo from '@/assets/logos/apoorva-mark.svg';

export function Footer() {
  return (
    <footer className="bg-[var(--color-navy-deep)] text-slate-300 border-t border-white/10">
      <Container className="py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={apoorvaLogo} alt="Apoorva logo" className="h-11 w-11 rounded-xl" />
              <div>
                <div className="font-display text-xl font-bold tracking-wider text-white">
                  APOORVA WATER TANKS
                </div>
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-sky-400">
                  House of VVK Polymers
                </div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              {COMPANY_INFO.aboutSummary}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {COMPANY_INFO.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-sky-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-sky-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/manufacturing" className="hover:text-sky-400 transition-colors">
                  Manufacturing
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sky-400 transition-colors">
                  About VVK Polymers
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-sky-400 transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-sky-400 transition-colors">
                  Contact &amp; Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Lines */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/products/apoorva-3-layer-classic-tank"
                  className="hover:text-sky-400 transition-colors"
                >
                  3-Layer Classic Tanks
                </Link>
              </li>
              <li>
                <Link
                  to="/products/apoorva-5-layer-thermo-guard"
                  className="hover:text-sky-400 transition-colors"
                >
                  5-Layer ThermoGuard
                </Link>
              </li>
              <li>
                <Link
                  to="/products/apoorva-loft-storage-tank"
                  className="hover:text-sky-400 transition-colors"
                >
                  Loft Storage Tanks
                </Link>
              </li>
              <li>
                <Link
                  to="/products/apoorva-industrial-custom-moulded"
                  className="hover:text-sky-400 transition-colors"
                >
                  Cold Boxes &amp; Industrial
                </Link>
              </li>
            </ul>
          </div>

          {/* Factory & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Manufacturing Plant
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={COMPANY_INFO.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-sky-400 transition-colors"
              >
                <MapPin className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                <div className="flex flex-col">
                  {COMPANY_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="hover:text-sky-400 transition-colors"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-sky-400 transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.brandName} · Manufactured by{' '}
            {COMPANY_INFO.manufacturer}, Thanjavur.
          </p>
          <p>Bi-Axial Rotomoulded LLDPE Water Storage Solutions</p>
        </div>
      </Container>
    </footer>
  );
}
