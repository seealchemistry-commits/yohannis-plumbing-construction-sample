'use client';

import { Languages } from 'lucide-react';
import { motion } from 'motion/react';
import { LOCALE_OPTIONS, type Locale } from '@/lib/i18n';
import { useLanguage } from '@/lib/i18n/context';
import {
  getAmharicEnglishToggleAriaLabel,
  getAmharicEnglishToggleLabel,
} from '@/lib/i18n/switcher';

export type LanguageSwitcherVariant = 'desktop' | 'mobile-bar' | 'mobile-drawer';

interface LanguageSwitcherProps {
  variant: LanguageSwitcherVariant;
  onSelectLocale?: () => void;
}

export default function LanguageSwitcher({
  variant,
  onSelectLocale,
}: LanguageSwitcherProps) {
  const { locale, setLocale, toggleLanguage, t } = useLanguage();
  const languageLabel = t.contractor.nav.languageLabel;
  const toggleAriaLabel = getAmharicEnglishToggleAriaLabel(locale);
  const toggleTargetShort = getAmharicEnglishToggleLabel(locale);

  const handleToggle = () => {
    toggleLanguage();
    onSelectLocale?.();
  };

  const handleSelect = (next: Locale) => {
    setLocale(next);
    onSelectLocale?.();
  };

  if (variant === 'mobile-bar') {
    return (
      <div
        role="group"
        aria-label={languageLabel}
        data-testid="language-switcher-mobile"
        className="inline-flex items-center rounded-xl border border-white/[0.12] bg-[#111214] p-0.5 md:hidden"
      >
        {LOCALE_OPTIONS.map((opt) => {
          const active = locale === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              data-testid={`mobile-lang-btn-${opt.code}`}
              title={opt.nativeName}
              aria-label={opt.nativeName}
              aria-pressed={active}
              onClick={() => handleSelect(opt.code)}
              className={`min-h-[30px] rounded-lg px-1.5 py-1 text-[10px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                active
                  ? 'bg-[#F59E0B] text-[#0A0A0B]'
                  : 'text-[#A1A8B3] hover:bg-[#16181D] hover:text-[#F8FAFC]'
              }`}
            >
              {opt.shortLabel}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'mobile-drawer') {
    return (
      <div
        data-testid="language-switcher-drawer"
        className="mb-2 space-y-1.5 rounded-xl border border-white/[0.08] bg-[#0A0A0B] p-1.5 md:hidden"
      >
        <button
          type="button"
          data-testid="drawer-lang-toggle-am-en"
          aria-label={toggleAriaLabel}
          onClick={handleToggle}
          className="flex min-h-[36px] w-full items-center justify-between rounded-lg border border-white/[0.08] bg-[#111214] px-3 py-1.5 text-xs font-semibold text-[#F5F2EB] transition-colors hover:border-[#F59E0B]/50 hover:bg-[#16181D]"
        >
          <span className="inline-flex items-center gap-2">
            <Languages className="h-3.5 w-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>{locale === 'am' ? 'አማርኛ → English' : 'English ↔ አማርኛ'}</span>
          </span>
          <span className="rounded-md bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-bold text-[#F59E0B]">
            {toggleTargetShort}
          </span>
        </button>

        <div
          role="group"
          aria-label={languageLabel}
          className="grid grid-cols-2 gap-1.5"
        >
          {LOCALE_OPTIONS.map((opt) => {
            const active = locale === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                data-testid={`drawer-lang-btn-${opt.code}`}
                aria-label={opt.nativeName}
                aria-pressed={active}
                onClick={() => handleSelect(opt.code)}
                className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#F59E0B] text-[#0A0A0B]'
                    : 'text-[#A1A8B3] hover:bg-[#16181D] hover:text-[#F8FAFC]'
                }`}
              >
                {opt.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={languageLabel}
      data-testid="language-switcher"
      className="hidden md:inline-flex items-center rounded-xl border border-white/[0.08] bg-[#111214] p-1"
    >
      <button
        type="button"
        data-testid="lang-toggle-am-en"
        title={toggleAriaLabel}
        aria-label={toggleAriaLabel}
        onClick={handleToggle}
        className="inline-flex min-h-[32px] items-center justify-center rounded-lg px-1.5 xl:px-2 py-1 text-[#F59E0B] transition-colors hover:bg-[#16181D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] shrink-0"
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span className="mx-1 h-4 w-px bg-white/[0.08]" aria-hidden="true" />

      {LOCALE_OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            data-testid={`lang-btn-${opt.code}`}
            title={opt.nativeName}
            aria-label={opt.nativeName}
            aria-pressed={active}
            onClick={() => handleSelect(opt.code)}
            className={`relative min-h-[32px] rounded-lg px-2 xl:px-2.5 py-1 text-[11px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
              active
                ? 'text-[#0A0A0B]'
                : 'text-[#A1A8B3] hover:bg-[#16181D] hover:text-[#F8FAFC]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="header-lang-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#F59E0B]"
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{opt.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
