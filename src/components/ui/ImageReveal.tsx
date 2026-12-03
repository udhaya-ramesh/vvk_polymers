import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

export function ImageReveal({
  src,
  alt,
  className,
  imgClassName,
  loading = 'lazy',
}: ImageRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn('overflow-hidden rounded-[var(--radius-md)]', className)}
    >
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </motion.div>
  );
}
