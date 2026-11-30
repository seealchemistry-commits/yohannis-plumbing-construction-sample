'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  AlertTriangle,
  ArrowRight,
  BadgeCheck,
  Phone,
  ShieldCheck,
  Wrench,
  Zap,
} from 'lucide-react';
import { COMPANY_INFO } from '@/lib/data/catalog';
import { HERO_CAROUSEL_SLIDES } from '@/lib/data/media';
import { useLanguage } from '@/lib/i18n/context';

const SLIDE_INTERVAL_MS = 4500;

interface HeroSectionProps {
  onGetFreeQuote: () => void;
  onEmergencyPlumbing: () => void;
}

const TRUST_ICONS = [ShieldCheck, Zap, Wrench, BadgeCheck] as const;

export default function HeroSection({
  onGetFreeQuote,
  onEmergencyPlumbing,
}: HeroSectionProps) {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const heroCopy = t.contractor.hero;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_CAROUSEL_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, []);

  return (
    <section
      id="home"
      data-active-slide={activeSlide}
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-gradient-to-b from-white via-white to-[#F8FAFC] dark:bg-none dark:bg-[#0B0D10]"
    >
      {/* Mobile Full-Bleed Plumbing Photography (Dark Mode Only) */}
      <div
        aria-hidden="true"
        data-testid="hero-mobile-visual"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden select-none dark:block dark:md:hidden"
      >
        {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
          const isCurrent = activeSlide === idx;
          const isEngineerSlide = slide.id === 'SLIDE-04';
          return (
            <Image
              key={slide.id}
              src={slide.imageUrl}
              alt=""
              fill
              sizes="(max-width: 767px) 100vw, 1px"
              priority
              referrerPolicy="no-referrer"
              className={`object-cover transition-opacity duration-1000 ease-out ${
                isEngineerSlide ? 'object-[58%_center]' : 'object-[65%_center]'
              } ${isCurrent ? 'opacity-100' : 'opacity-0'}`}
            />
          );
        })}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0D10]/70 via-[#0B0D10]/40 to-[#0B0D10]/85" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D10]/70 via-[#0B0D10]/25 to-transparent" />
      </div>

      {/* Desktop / Tablet Fixed Auto-Sliding Plumbing Photography (Dark Mode Only) */}
      <div
        aria-hidden="true"
        data-testid="hero-ambient-backdrop"
        className="pointer-events-none absolute inset-0 hidden overflow-hidden select-none dark:md:block"
      >
        {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
          const isCurrent = activeSlide === idx;
          const isEngineerSlide = slide.id === 'SLIDE-04';
          return (
            <div
              key={slide.id}
              data-testid={`hero-slide-bg-${idx}`}
              className={`absolute inset-0 ${slide.cssClass} bg-cover bg-fixed transition-opacity duration-1000 ease-out ${
                isEngineerSlide ? 'bg-[72%_18%]' : 'bg-center'
              } ${isCurrent ? 'opacity-100' : 'opacity-0'}`}
            />
          );
        })}

        {/* Directional gradient overlay in Dark Mode */}
        <div
          data-testid="hero-dark-overlay"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0D10]/85 via-[#0B0D10]/30 to-transparent"
        />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 md:pt-18 md:pb-12 lg:px-10 lg:pt-24 lg:pb-16">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#B45309] dark:text-[#D4AF37] uppercase">
            {heroCopy.eyebrow}
          </p>

          <h1 className="mt-4 text-balance text-3xl font-bold leading-[1.14] tracking-tight text-[#0F172A] dark:text-[#F8FAFC] sm:text-5xl lg:text-[3.25rem]">
            {heroCopy.headline}
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-[1.7] tracking-[0.01em] text-[#1E293B] dark:text-[#E2E8F0] sm:text-base">
            {heroCopy.subcopy}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onGetFreeQuote}
              data-testid="hero-primary-cta"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl bg-[#F59E0B] px-6 py-3 text-sm font-bold text-[#0A0A0B] shadow-[0_12px_28px_-10px_rgba(245,158,11,0.45)] transition-colors hover:bg-[#D97706] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] whitespace-nowrap shrink-0"
            >
              <span>{heroCopy.primaryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onEmergencyPlumbing}
              data-testid="hero-emergency-cta"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] shadow-sm transition-colors hover:border-[#D97706] hover:bg-amber-50/40 dark:border-[#F59E0B]/45 dark:bg-[#111214]/90 dark:text-[#F5F2EB] dark:shadow-none dark:hover:border-[#F59E0B] dark:hover:bg-[#16181D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] whitespace-nowrap shrink-0"
            >
              <AlertTriangle className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
              <span>{heroCopy.secondaryCta}</span>
            </button>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-[#1E293B] dark:text-[#E2E8F0]">
            <span className="inline-flex items-center gap-2 text-[#334155] dark:text-[#CBD5E1]">
              <Phone className="h-4 w-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
              <span>{heroCopy.hotlineLabel}:</span>
            </span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="font-mono tabular-nums font-bold text-[#0F172A] dark:text-[#F8FAFC] transition-colors hover:text-[#D97706] dark:hover:text-[#F59E0B] hover:underline"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Slide indicator strip */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p
            data-testid="hero-active-slide-label"
            className="text-xs font-medium text-[#334155] dark:text-[#A1A8B3]"
          >
            <span className="font-mono tabular-nums font-bold text-[#B45309] dark:text-[#F59E0B]">
              0{activeSlide + 1} / 0{HERO_CAROUSEL_SLIDES.length}
            </span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <span>{heroCopy.slideLabels[activeSlide]}</span>
          </p>

          <div
            role="group"
            aria-label="Hero Carousel Slides"
            className="flex items-center gap-2"
          >
            {HERO_CAROUSEL_SLIDES.map((slide, idx) => {
              const selected = activeSlide === idx;
              return (
                <button
                  key={slide.id}
                  type="button"
                  data-testid={`hero-slide-dot-${idx}`}
                  aria-label={heroCopy.slideLabels[idx]}
                  aria-pressed={selected}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2 rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                    selected
                      ? 'w-8 bg-[#F59E0B]'
                      : 'w-2 bg-slate-300 dark:bg-white/30 hover:bg-[#F59E0B]/70'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* 4-Column Trust Strip (2x2 on mobile, 4-column on desktop) */}
        <div
          data-testid="hero-trust-strip"
          className="mt-8 grid grid-cols-2 gap-2.5 border-t border-slate-200 dark:border-white/[0.12] pt-5 sm:gap-3 sm:pt-6 lg:grid-cols-4"
        >
          {heroCopy.trustStrip.map((label, idx) => {
            const Icon = TRUST_ICONS[idx] ?? ShieldCheck;
            return (
              <div
                key={label}
                className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3 py-3 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] dark:border-white/[0.1] dark:bg-[#111214]/85 dark:shadow-none sm:gap-3 sm:px-4 sm:py-3.5"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D97706]/35 bg-amber-50 dark:border-[#F59E0B]/30 dark:bg-[#F59E0B]/10 sm:h-9 sm:w-9">
                  <Icon className="h-4 w-4 text-[#B45309] dark:text-[#F59E0B] sm:h-4.5 sm:w-4.5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC] sm:text-sm">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
