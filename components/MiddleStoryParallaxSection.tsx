'use client';

import { ArrowRight, Quote, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import ScrollReveal from './ScrollReveal';

interface MiddleStoryParallaxSectionProps {
  onRequestQuote: () => void;
}

export default function MiddleStoryParallaxSection({
  onRequestQuote,
}: MiddleStoryParallaxSectionProps) {
  const { t } = useLanguage();
  const copy = t.contractor.storyBanner;

  return (
    <section
      id="story-highlight"
      data-testid="middle-story-parallax"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#F8FAFC] py-16 dark:bg-[#0B0D10] lg:py-20"
    >
      {/* Fixed plumbing background photo (Dark Mode Only) */}
      <div
        aria-hidden="true"
        data-testid="story-parallax-bg"
        className="pointer-events-none absolute inset-0 hidden select-none parallax-story-bg bg-cover bg-center bg-fixed dark:block"
      />
      <div
        aria-hidden="true"
        data-testid="story-parallax-overlay"
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#0B0D10]/70 via-[#0B0D10]/30 to-black/20 dark:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Story & Quote */}
          <ScrollReveal className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-[0_8px_24px_-10px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/55 dark:border-[#D4AF37]/30 dark:bg-[#0B0D10]/82 dark:shadow-none dark:hover:border-[#D4AF37]/50">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#B45309] dark:text-[#D4AF37] uppercase">
                <Quote className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{copy.eyebrow}</span>
              </div>

              <h2 className="mt-3 text-balance text-xl font-bold leading-[1.28] tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-2xl lg:text-[1.75rem]">
                {copy.quoteHeadline}
              </h2>

              <p className="mt-3.5 text-sm leading-[1.7] tracking-[0.01em] text-[#1E293B] dark:text-[#E2E8F0]">
                {copy.storyBody}
              </p>

              <p className="mt-4 text-xs font-semibold tracking-wide text-[#B45309] dark:text-[#D4AF37]">
                {copy.quoteAttribution}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Highlight Box */}
          <ScrollReveal delay={0.05} className="lg:col-span-5">
            <div
              data-testid="story-highlight-box"
              className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.1)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706]/60 dark:border-[#D4AF37]/45 dark:bg-[#0B0D10]/88 dark:shadow-[0_18px_42px_-14px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-white/[0.08] pb-3">
                <ShieldCheck
                  className="h-4.5 w-4.5 shrink-0 text-[#B45309] dark:text-[#D4AF37]"
                  aria-hidden="true"
                />
                <h3 className="text-sm font-bold leading-snug tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {copy.highlightTitle}
                </h3>
              </div>

              <dl className="mt-3.5 space-y-2.5">
                {copy.highlightItems.map((item) => (
                  <div
                    key={item.metric}
                    className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 transition-colors hover:border-[#D97706]/45 dark:border-white/[0.06] dark:bg-[#111214]/95 dark:hover:border-[#D4AF37]/30"
                  >
                    <dt className="shrink-0 font-mono tabular-nums text-sm font-bold text-[#B45309] dark:text-[#D4AF37]">
                      {item.metric}
                    </dt>
                    <dd className="text-xs leading-[1.55] text-[#1E293B] dark:text-[#CBD5E1]">
                      {item.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <button
                type="button"
                data-testid="story-highlight-cta"
                onClick={onRequestQuote}
                className="mt-4 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0A0A0B] transition-colors hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                <span>{copy.highlightCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
