'use client';

import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import ScrollReveal from './ScrollReveal';

interface ServicesGridSectionProps {
  onSelectServiceQuote: (serviceTitle: string) => void;
}

export default function ServicesGridSection({
  onSelectServiceQuote,
}: ServicesGridSectionProps) {
  const { t } = useLanguage();
  const copy = t.contractor.services;

  return (
    <section
      id="services"
      data-testid="unified-service-block"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-white py-16 dark:bg-[#0B0D10] lg:py-20"
    >
      {/* Fixed plumbing background photo (Dark Mode Only) */}
      <div
        aria-hidden="true"
        data-testid="services-parallax-bg"
        className="pointer-events-none absolute inset-0 hidden select-none parallax-story-bg bg-cover bg-center bg-fixed dark:block"
      />
      <div
        aria-hidden="true"
        data-testid="services-parallax-overlay"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/50 to-black/25 dark:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Editorial Headline & Concise Summary */}
          <ScrollReveal className="lg:col-span-7">
            <div className="border-l-2 border-[#D97706] dark:border-[#D4AF37] pl-5 sm:pl-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#D97706] dark:bg-[#D4AF37]" />
                <p className="text-xs font-semibold tracking-[0.1em] text-[#B45309] dark:text-[#D4AF37] uppercase dark:drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                  {copy.eyebrow}
                </p>
              </div>

              <h2 className="mt-3 text-balance text-2xl font-bold leading-[1.24] tracking-normal text-[#0F172A] dark:text-[#F8FAFC] dark:drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl lg:text-4xl">
                {copy.headline}
              </h2>

              <p
                data-testid="unified-service-summary"
                className="mt-4 max-w-2xl text-sm leading-[1.8] text-[#1E293B] dark:text-[#E2E8F0] dark:drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:text-base"
              >
                {copy.unifiedSummary}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Clean White Installation-to-Handover Panel in Light Mode / Dark & Gold in Dark Mode */}
          <ScrollReveal delay={0.05} className="lg:col-span-5">
            <div
              data-testid="unified-service-panel"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.12)] dark:border-[#D4AF37]/45 dark:bg-[#0B0D10]/88 dark:shadow-[0_18px_42px_-14px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/[0.08] pb-3">
                <ShieldCheck
                  className="h-4.5 w-4.5 shrink-0 text-[#B45309] dark:text-[#D4AF37]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold leading-snug tracking-normal text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.panelTitle}
                </h3>
              </div>

              <dl className="mt-3.5 space-y-2.5">
                {copy.panelStages.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 dark:border-white/[0.06] dark:bg-[#111214]/95"
                  >
                    <dt className="shrink-0 font-mono tabular-nums text-sm font-bold text-[#B45309] dark:text-[#D4AF37]">
                      {stage.step}
                    </dt>
                    <dd className="text-xs leading-[1.55] text-[#1E293B] dark:text-[#CBD5E1]">
                      {stage.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                data-testid="unified-service-quote-btn"
                onClick={() => onSelectServiceQuote(copy.unifiedTitle)}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-xs font-bold text-[#0A0A0B] transition-colors hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] sm:text-sm"
              >
                <span>{copy.requestQuoteBtn}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
