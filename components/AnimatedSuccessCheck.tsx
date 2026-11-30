'use client';

import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface AnimatedSuccessCheckProps {
  className?: string;
  variant?: 'gold' | 'emerald';
}

export default function AnimatedSuccessCheck({
  className = '',
  variant = 'gold',
}: AnimatedSuccessCheckProps) {
  const prefersReducedMotion = useReducedMotion();
  const isGold = variant === 'gold';

  const pulseClass = isGold ? 'bg-[#D4AF37]/35' : 'bg-emerald-400/35';
  const badgeClass = isGold
    ? 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#F5D77F] shadow-[0_0_12px_rgba(212,175,55,0.28)]'
    : 'border-emerald-400/55 bg-emerald-500/20 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.28)]';

  if (prefersReducedMotion) {
    return (
      <span
        data-testid="animated-success-check"
        aria-hidden="true"
        className={`relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${badgeClass} ${className}`}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
    );
  }

  return (
    <span
      data-testid="animated-success-check"
      aria-hidden="true"
      className={`relative mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center ${className}`}
    >
      <motion.span
        initial={{ scale: 0.75, opacity: 0.65 }}
        animate={{ scale: 1.55, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 rounded-full ${pulseClass}`}
      />
      <motion.span
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 22 }}
        className={`relative inline-flex h-5 w-5 items-center justify-center rounded-full border ${badgeClass}`}
      >
        <motion.span
          initial={{ scale: 0.4, opacity: 0, rotate: -14 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ delay: 0.08, type: 'spring', stiffness: 420, damping: 20 }}
          className="inline-flex items-center justify-center"
        >
          <Check className="h-3.5 w-3.5 stroke-[2.6]" />
        </motion.span>
      </motion.span>
    </span>
  );
}
