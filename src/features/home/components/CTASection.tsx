import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { COMPANY_INFO } from '@/services/companyData';

export function CTASection() {
  return (
    <section className="py-20 lg:py-24 bg-[var(--color-background)]">
      <Container>
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[var(--radius-xl)] bg-gradient-to-br from-[var(--color-navy-deep)] via-[#10203d] to-[#0a2f52] p-8 sm:p-14 lg:p-16 text-white shadow-2xl border border-white/10">
            <div className="bg-industrial-grid absolute inset-0 opacity-40 pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.22em] text-sky-400">
                  Direct From Manufacturer · VVK Polymers
                </span>
                <h2 className="heading-h2 text-white">
                  READY TO TALK ABOUT YOUR WATER STORAGE NEEDS?
                </h2>
                <p className="body-text text-slate-300">
                  Need residential 3-layer or 5-layer overhead tanks, dealer partnerships across South India, or custom-moulded industrial vessels? Our Thanjavur engineering team is ready to help.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <MagneticButton>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-8 py-4 text-base font-bold text-white shadow-[var(--shadow-glow-primary)] hover:bg-[var(--color-primary-dark)] transition-colors"
                  >
                    <span>ENQUIRE NOW</span>
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </MagneticButton>
                <a
                  href={`tel:${COMPANY_INFO.phones[0].replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  <PhoneCall className="h-4 w-4 text-sky-400" />
                  <span>{COMPANY_INFO.phones[0]}</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
