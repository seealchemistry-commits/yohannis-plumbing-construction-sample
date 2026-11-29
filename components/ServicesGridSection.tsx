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
      className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0D10] py-16 lg:py-20"
    >
      {/* Fixed plumbing background photo (zero blur) with high-contrast directional overlay */}
      <div
        aria-hidden="true"
        data-testid="services-parallax-bg"
        className="pointer-events-none absolute inset-0 select-none parallax-story-bg bg-cover bg-center bg-fixed"
      />
      <div
        aria-hidden="true"
        data-testid="services-parallax-overlay"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/50 to-black/25"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Clean Editorial Headline & Concise Summary */}
          <ScrollReveal className="lg:col-span-7">
            <div className="border-l-2 border-[#D4AF37]/80 pl-5 sm:pl-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-[#D4AF37]" />
                <p className="text-xs font-semibold tracking-[0.1em] text-[#D4AF37] uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]">
                  {copy.eyebrow}
                </p>
              </div>

              <h2 className="mt-3 text-balance text-2xl font-bold leading-[1.24] tracking-normal text-[#F8FAFC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl lg:text-4xl">
                {copy.headline}
              </h2>

              <p
                data-testid="unified-service-summary"
                className="mt-4 max-w-2xl text-sm leading-[1.8] text-[#E2E8F0] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:text-base"
              >
                {copy.unifiedSummary}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Single Dark & Gold Installation-to-Handover Panel */}
          <ScrollReveal delay={0.05} className="lg:col-span-5">
            <div
              data-testid="unified-service-panel"
              className="rounded-2xl border border-[#D4AF37]/45 bg-[#0B0D10]/88 p-5 sm:p-6 shadow-[0_18px_42px_-14px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center gap-2 border-b border-white/[0.08] pb-3">
                <ShieldCheck
                  className="h-4.5 w-4.5 shrink-0 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold leading-snug tracking-normal text-[#F8FAFC]">
                  {copy.panelTitle}
                </h3>
              </div>

              <dl className="mt-3.5 space-y-2.5">
                {copy.panelStages.map((stage) => (
                  <div
                    key={stage.step}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-[#111214]/95 px-3.5 py-2.5"
                  >
                    <dt className="shrink-0 font-mono tabular-nums text-sm font-bold text-[#D4AF37]">
                      {stage.step}
                    </dt>
                    <dd className="text-xs leading-[1.55] text-[#CBD5E1]">
                      {stage.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                data-testid="unified-service-quote-btn"
                onClick={() => onSelectServiceQuote(copy.unifiedTitle)}
                className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-4 py-2.5 text-xs font-bold text-[#0B0D10] transition-colors hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:text-sm"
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
