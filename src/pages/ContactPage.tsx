import { useSearchParams } from 'react-router-dom';
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { PageTransition } from '@/components/layout/PageTransition';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { EnquiryForm } from '@/features/contact/components/EnquiryForm';
import { COMPANY_INFO } from '@/services/companyData';
import { usePageMeta } from '@/utils/seo';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') ?? '';

  usePageMeta(
    'Contact Apoorva Water Tanks',
    'Get in touch with VVK Polymers in Thanjavur for Apoorva water tank orders, dealership enquiries, and custom industrial rotomoulding.'
  );

  return (
    <PageTransition>
      <section className="bg-[var(--color-navy-deep)] text-white pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="bg-industrial-grid absolute inset-0 opacity-45 pointer-events-none" />
        <Container className="relative z-10 space-y-5">
          <Badge variant="primary">Get In Touch · VVK Polymers</Badge>
          <h1 className="heading-h1 text-white max-w-4xl">
            LET&apos;S BUILD A BETTER WATER SOLUTION.
          </h1>
          <p className="body-text text-slate-300 max-w-2xl">
            Reach our Thanjavur manufacturing headquarters for residential tank orders, South India dealer partnerships, or custom-moulded industrial requirements.
          </p>
        </Container>
      </section>

      <section className="py-16 lg:py-24 bg-[var(--color-background)]">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <Card className="p-6 sm:p-10">
                <div className="space-y-2 mb-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                    Send an Enquiry
                  </h2>
                  <p className="text-sm text-slate-600">
                    Share your required tank capacity, layer variant, or custom moulding brief.
                  </p>
                </div>
                <EnquiryForm defaultRequirement={productParam} />
              </Card>
            </div>

            {/* Verified Facility Info */}
            <div className="lg:col-span-5 space-y-6">
              <Card variant="dark" className="p-7 sm:p-8 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                    Manufacturing Facility
                  </span>
                  <h2 className="font-display text-2xl font-bold text-white mt-1">
                    {COMPANY_INFO.manufacturer}
                  </h2>
                  <p className="text-sm text-slate-300 mt-1">
                    Home of {COMPANY_INFO.brandName}
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-sky-400 mt-0.5" />
                    <div className="space-y-2">
                      <p className="text-slate-200 leading-relaxed">{COMPANY_INFO.address}</p>
                      <a
                        href={COMPANY_INFO.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                    <Phone className="h-5 w-5 shrink-0 text-sky-400 mt-0.5" />
                    <div className="space-y-1">
                      <div className="text-xs uppercase tracking-wider text-slate-400">
                        Sales &amp; Support Lines
                      </div>
                      {COMPANY_INFO.phones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="block font-semibold text-white hover:text-sky-300 transition-colors"
                        >
                          {phone}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start gap-3 pt-2 border-t border-white/10">
                    <Mail className="h-5 w-5 shrink-0 text-sky-400 mt-0.5" />
                    <div>
                      <div className="text-xs uppercase tracking-wider text-slate-400">
                        Email Support
                      </div>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="font-semibold text-white hover:text-sky-300 transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap gap-2">
                  {COMPANY_INFO.certifications.map((cert) => (
                    <span
                      key={cert}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-200"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                      {cert}
                    </span>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </PageTransition>
  );
}
