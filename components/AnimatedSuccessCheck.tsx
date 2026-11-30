'use client';

import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface AnimatedSuccessCheckProps {
  className?: string;
  variant?: 'gold' | 'emerald';
  size?: 'sm' | 'md';
}

export default function AnimatedSuccessCheck({
  className = '',
  variant = 'gold',
  size = 'md',
}: AnimatedSuccessCheckProps) {
  const prefersReducedMotion = useReducedMotion();
  const isGold = variant === 'gold';
  const isCompact = size === 'sm';

  const containerSize = isCompact ? 'h-6 w-6' : 'h-10 w-10';
  const iconSize = isCompact ? 'h-3.5 w-3.5' : 'h-5 w-5';

  const pulseClass = isGold ? 'bg-[#D4AF37]/40' : 'bg-emerald-400/40';
  const haloClass = isGold
    ? 'border-[#D4AF37]/45'
    : 'border-emerald-400/45';
  const badgeClass = isGold
    ? 'border-[#D4AF37]/75 bg-gradient-to-br from-[#D4AF37]/25 via-[#D4AF37]/12 to-[#0B0D10] text-[#F5D77F] shadow-[0_0_22px_rgba(212,175,55,0.38)]'
    : 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.32)]';

  if (prefersReducedMotion) {
    return (
      <span
        data-testid="animated-success-check"
        aria-hidden="true"
        className={`relative mt-0.5 inline-flex ${containerSize} shrink-0 items-center justify-center rounded-full border ${badgeClass} ${className}`}
      >
        <Check className={`${iconSize} stroke-[2.75]`} />
      </span>
    );
  }

  return (
    <span
      data-testid="animated-success-check"
      aria-hidden="true"
      className={`relative mt-0.5 inline-flex ${containerSize} shrink-0 items-center justify-center ${className}`}
    >
      {/* Expanding outer celebratory pulse ring */}
      <motion.span
        initial={{ scale: 0.65, opacity: 0.7 }}
        animate={{ scale: 1.7, opacity: 0 }}
        transition={{ duration: 0.72, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 rounded-full ${pulseClass}`}
      />

      {/* Secondary settling halo ring */}
      <motion.span
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: [0.7, 1.2, 1.08], opacity: [0, 0.75, 0.25] }}
        transition={{ duration: 0.55, delay: 0.05, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 rounded-full border ${haloClass}`}
      />

      {/* Spring-popping circular emblem */}
      <motion.span
        initial={{ scale: 0.45, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 19 }}
        className={`relative inline-flex ${containerSize} items-center justify-center rounded-full border ${badgeClass}`}
      >
        {/* Left-to-right drawn checkmark reveal with subtle settle */}
        <motion.span
          initial={{ clipPath: 'inset(0 100% 0 0)', scale: 0.85, opacity: 0.35 }}
          animate={{
            clipPath: 'inset(0 0% 0 0)',
            scale: [0.85, 1.14, 1],
            opacity: 1,
          }}
          transition={{
            duration: 0.38,
            delay: 0.14,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-flex items-center justify-center"
        >
          <Check className={`${iconSize} stroke-[2.8]`} />
        </motion.span>
      </motion.span>
    </span>
  );
}
