import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { QUALITY_PROCESS } from '@/services/companyData';

export function QualitySection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionTitle
          eyebrow="Quality System"
          title="Quality Isn't a Feature. It's Our Process."
          subtitle="From virgin LLDPE batch verification to final dispatch across South India, every tank passes eight documented checkpoints."
          align="center"
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {QUALITY_PROCESS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative rounded-[var(--radius-lg)] border border-slate-200 bg-slate-50/70 p-6 hover:bg-white hover:border-sky-300 hover:shadow-[var(--shadow-soft)] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-navy-deep)] font-mono text-xs font-bold text-sky-400">
                  {item.step}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {item.standard}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-slate-900 uppercase tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.description}</p>

              {/* Flow indicator arrow */}
              {idx < QUALITY_PROCESS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-white border border-slate-200 text-sky-600 shadow-xs"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              )}
              {idx < QUALITY_PROCESS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex sm:hidden justify-center pt-3 text-sky-500"
                >
                  <ArrowDown className="h-4 w-4" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
