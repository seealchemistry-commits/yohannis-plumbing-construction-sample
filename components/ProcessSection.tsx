'use client';

import { useLanguage } from '@/lib/i18n/context';
import ScrollReveal from './ScrollReveal';

export default function ProcessSection() {
  const { t } = useLanguage();
  const copy = t.contractor.process;

  return (
    <section
      id="process"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] py-14 transition-colors duration-200 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.08em] text-[var(--accent-gold)] uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2 text-balance text-2xl font-bold leading-[1.22] tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {copy.headline}
          </h2>
          <p className="mt-2.5 text-sm leading-[1.65] text-[var(--text-muted)]">
            {copy.subcopy}
          </p>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {copy.steps.map((step, idx) => (
            <ScrollReveal key={step.number} delay={idx * 0.025}>
              <div
                data-testid={`process-step-${step.number}`}
                className="flex h-full flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 sm:p-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)] dark:shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60 hover:shadow-[0_12px_28px_-14px_rgba(212,175,55,0.22)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#D97706]/35 bg-amber-50 font-mono tabular-nums text-[11px] font-bold text-[#B45309] dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/10 dark:text-[var(--accent-amber)]">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" aria-hidden="true" />
                </div>
                <h3 className="mt-2.5 text-sm font-bold leading-snug text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-1 text-xs leading-[1.5] text-[var(--text-muted)]">
                  {step.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
