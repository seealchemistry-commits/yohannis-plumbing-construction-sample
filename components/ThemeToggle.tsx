'use client';

import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '@/lib/i18n/context';
import { useTheme } from '@/lib/theme/context';
import { getThemeToggleAriaLabel } from '@/lib/theme/theme';

export default function ThemeToggle() {
  const { locale } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const ariaLabel = getThemeToggleAriaLabel(theme, locale);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      data-testid="theme-toggle-btn"
      data-theme-state={theme}
      aria-label={ariaLabel}
      title={ariaLabel}
      aria-pressed={!isDark}
      className="inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--accent-amber)] transition-colors hover:border-[#D4AF37]/60 hover:bg-[var(--bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
    >
      <motion.span
        key={theme}
        initial={{ scale: 0.78, rotate: -20, opacity: 0.5 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="inline-flex items-center justify-center"
      >
        {isDark ? (
          <Sun className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-[#B45309]" aria-hidden="true" />
        )}
      </motion.span>
    </button>
  );
}
