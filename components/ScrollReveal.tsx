'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealVariant = 'fade-up' | 'fade-left' | 'fade-right';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
}

const HIDDEN_TRANSFORM_CLASS: Record<RevealVariant, string> = {
  'fade-up': 'translate-y-4',
  'fade-left': 'translate-y-4 md:translate-y-0 md:-translate-x-4',
  'fade-right': 'translate-y-4 md:translate-y-0 md:translate-x-4',
};

export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId: number | null = null;
    const triggerReveal = () => {
      rafId = window.requestAnimationFrame(() => {
        setIsVisible(true);
      });
    };

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      triggerReveal();
      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    const rect = el.getBoundingClientRect();
    const viewportHeight =
      window.innerHeight || document.documentElement.clientHeight;
    if (rect.top <= viewportHeight * 0.96) {
      triggerReveal();
      return () => {
        if (rafId !== null) window.cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= 0) {
            triggerReveal();
            observer.unobserve(el);
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      data-scroll-reveal={variant}
      data-revealed={isVisible ? 'true' : 'false'}
      style={
        delay > 0
          ? { transitionDelay: `${Math.round(delay * 1000)}ms` }
          : undefined
      }
      className={`transition-[opacity,transform] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        isVisible
          ? 'translate-x-0 translate-y-0 opacity-100'
          : `opacity-0 ${HIDDEN_TRANSFORM_CLASS[variant]}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
