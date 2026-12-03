import { motion } from 'framer-motion';
import { Award, Leaf, Shield } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { WHY_APOORVA } from '@/services/companyData';

const ICONS = {
  quality: Award,
  durability: Shield,
  sustainability: Leaf,
};

export function WhyApoorva() {
  return (
    <section className="py-20 lg:py-28 bg-white border-y border-slate-200/80">
      <Container>
        <SectionTitle
          eyebrow="Why Apoorva"
          title="Built Around Pure Storage & Unmatched Strength"
          subtitle="Three engineering commitments behind every tank moulded at VVK Polymers."
          align="center"
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {WHY_APOORVA.map((pillar, idx) => {
            const Icon = ICONS[pillar.id as keyof typeof ICONS] ?? Award;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-[var(--radius-lg)] bg-slate-50 border border-slate-200 p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-white hover:border-sky-300 hover:shadow-[var(--shadow-card-hover)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-[var(--color-navy-deep)] text-sky-400 group-hover:bg-[var(--color-primary)] group-hover:text-white transition-colors duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
                    {pillar.badge}
                  </span>
                </div>

                <div className="text-xs font-bold uppercase tracking-wider text-sky-700">
                  {pillar.subtitle}
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
