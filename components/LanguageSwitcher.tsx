'use client';

import { Languages } from 'lucide-react';
import { motion } from 'motion/react';
import { LOCALE_OPTIONS, type Locale } from '@/lib/i18n';
import { useLanguage } from '@/lib/i18n/context';
import {
  getAmharicEnglishToggleAriaLabel,
  getAmharicEnglishToggleLabel,
  PRIMARY_TOGGLE_LOCALES,
} from '@/lib/i18n/switcher';

export type LanguageSwitcherVariant = 'desktop' | 'mobile-bar' | 'mobile-drawer';

interface LanguageSwitcherProps {
  variant: LanguageSwitcherVariant;
  onSelectLocale?: () => void;
}

const TOGGLE_OPTIONS = LOCALE_OPTIONS.filter((opt) =>
  (PRIMARY_TOGGLE_LOCALES as readonly string[]).includes(opt.code)
);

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
        className="inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-0.5 md:hidden"
      >
        <button
          type="button"
          data-testid="mobile-lang-toggle-am-en"
          aria-label={toggleAriaLabel}
          title={toggleAriaLabel}
          onClick={handleToggle}
          className="inline-flex min-h-[32px] items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold text-[var(--text-body)] transition-colors hover:bg-[var(--bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
        >
          <Languages className="h-3 w-3 shrink-0 text-[var(--accent-amber)]" aria-hidden="true" />
          <span className="text-[var(--accent-amber)]">
            {locale === 'am' ? 'አማ' : 'EN'}
          </span>
          <span className="text-[var(--text-muted)]" aria-hidden="true">
            /
          </span>
          <span className="text-[var(--text-muted)]">{toggleTargetShort}</span>
        </button>
      </div>
    );
  }

  if (variant === 'mobile-drawer') {
    return (
      <div
        data-testid="language-switcher-drawer"
        className="mb-2 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-1.5 md:hidden"
      >
        <button
          type="button"
          data-testid="drawer-lang-toggle-am-en"
          aria-label={toggleAriaLabel}
          onClick={handleToggle}
          className="flex min-h-[36px] w-full items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-body)] transition-colors hover:border-[#F59E0B]/50 hover:bg-[var(--bg-card-hover)]"
        >
          <span className="inline-flex items-center gap-2">
            <Languages className="h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
            <span>{locale === 'am' ? 'አማርኛ → English' : 'English → አማርኛ'}</span>
          </span>
          <span className="rounded-md bg-[#F59E0B]/15 px-2 py-0.5 text-[11px] font-bold text-[var(--accent-amber)]">
            {toggleTargetShort}
          </span>
        </button>

        <div
          role="group"
          aria-label={languageLabel}
          className="grid grid-cols-2 gap-1.5"
        >
          {TOGGLE_OPTIONS.map((opt) => {
            const active = locale === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                aria-label={opt.nativeName}
                aria-pressed={active}
                onClick={() => handleSelect(opt.code)}
                className={`min-h-[36px] rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#F59E0B] text-[#0A0A0B]'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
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
      className="hidden md:inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1"
    >
      <button
        type="button"
        data-testid="lang-toggle-am-en"
        title={toggleAriaLabel}
        aria-label={toggleAriaLabel}
        onClick={handleToggle}
        className="inline-flex min-h-[32px] items-center justify-center rounded-lg px-2 py-1 text-[var(--accent-amber)] transition-colors hover:bg-[var(--bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] shrink-0"
      >
        <Languages className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      <span className="mx-1 h-4 w-px bg-[var(--border-subtle)]" aria-hidden="true" />

      {TOGGLE_OPTIONS.map((opt) => {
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
            className={`relative min-h-[32px] rounded-lg px-3 py-1 text-[11px] font-bold tracking-wide transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
              active
                ? 'text-[#0A0A0B]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--text-primary)]'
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
