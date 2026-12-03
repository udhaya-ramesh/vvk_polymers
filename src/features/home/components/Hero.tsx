import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Factory, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BiAxialRotomoulding } from '@/features/manufacturing/components/BiAxialRotomoulding';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--color-navy-deep)] text-white pt-24 pb-16 lg:pt-28 lg:pb-20">
      {/* Background fade + subtle industrial grid & glow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="bg-industrial-grid absolute inset-0 opacity-60" />
        <div className="absolute -top-32 -left-24 h-[520px] w-[520px] rounded-full bg-sky-500/15 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[480px] w-[480px] rounded-full bg-cyan-500/12 blur-[120px]" />
      </motion.div>

      <Container className="relative z-10 space-y-10">
        {/* Top Hero Statement + Tank Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sky-300"
            >
              <ShieldCheck className="h-4 w-4 text-sky-400" />
              <span>ISO · FDA · ISI Certified · VVK Polymers</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="heading-h1 tracking-tight text-white"
            >
              ENGINEERED FOR WATER.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-100">
                BUILT TO LAST.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="body-text text-slate-300 max-w-2xl"
            >
              Premium roto-moulded water storage solutions manufactured by{' '}
              <strong className="text-white font-semibold">VVK Polymers</strong> using advanced bi-axial rotational moulding technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <MagneticButton>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2.5 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[var(--shadow-glow-primary)] hover:bg-[var(--color-primary-dark)] transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Explore Products</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </MagneticButton>

              <Link
                to="/manufacturing"
                className="inline-flex items-center gap-2.5 rounded-[var(--radius-md)] border border-white/20 bg-white/5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-white/10 hover:border-white/40 transition-all duration-200"
              >
                <Factory className="h-5 w-5 text-sky-400" />
                <span>Our Manufacturing</span>
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </Link>
            </motion.div>
          </div>

          {/* Right: Compact Floating Product Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex lg:col-span-4 justify-end"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              className="relative w-full max-w-[300px] rounded-[var(--radius-xl)] overflow-hidden border border-white/15 bg-[#0a1120] shadow-[0_28px_70px_-20px_rgba(14,165,233,0.4)]"
            >
              <img
                src="/images/hero-tank.jpg"
                alt="Apoorva premium bi-axial roto-moulded LLDPE water storage tank"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/15 px-3.5 py-2.5 flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-sky-400">
                    500L – 5000L · LLDPE
                  </div>
                  <div className="font-display text-xs font-bold text-white">
                    Apoorva Multi-Layer Series
                  </div>
                </div>
                <span className="rounded-md bg-sky-500/20 border border-sky-400/30 px-2 py-0.5 text-[10px] font-mono font-bold text-sky-300">
                  3–6 Layer
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Interactive 3D 4-Arm Fixed-Turret Bi-Axial Rotomoulding Simulator on Landing */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        >
          <BiAxialRotomoulding />
        </motion.div>
      </Container>
    </section>
  );
}
