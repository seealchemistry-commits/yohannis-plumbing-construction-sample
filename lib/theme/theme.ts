import type { Locale } from '@/lib/i18n/types';

export type ThemeMode = 'dark' | 'light';

export const DEFAULT_THEME: ThemeMode = 'light';
export const THEME_STORAGE_KEY = 'tirat_plumbing_theme_v1';
export const THEME_CHANGE_EVENT = 'tirat-theme-change';

export function isSupportedTheme(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

export function resolveInitialTheme(
  storedValue: string | null | undefined
): ThemeMode {
  return isSupportedTheme(storedValue) ? storedValue : DEFAULT_THEME;
}

export function toggleThemeMode(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}

export function getThemeToggleAriaLabel(
  current: ThemeMode,
  locale: Locale
): string {
  if (locale === 'am') {
    return current === 'dark'
      ? 'ወደ ብርሃን ገጽታ ቀይር (Switch to light mode)'
      : 'ወደ ጨለማ ገጽታ ቀይር (Switch to dark mode)';
  }
  return current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}

export const THEME_CSS_VAR_KEYS = [
  '--color-obsidian-950',
  '--color-obsidian-900',
  '--color-obsidian-850',
  '--color-amber-500',
  '--color-amber-600',
  '--color-ivory-100',
  '--color-slate-muted',
  '--bg-page',
  '--bg-surface',
  '--bg-surface-alt',
  '--bg-card',
  '--bg-card-hover',
  '--bg-input',
  '--bg-footer',
  '--bg-header',
  '--text-primary',
  '--text-body',
  '--text-secondary',
  '--text-muted',
  '--border-subtle',
  '--border-strong',
  '--accent-gold',
  '--accent-amber',
] as const;

export function getThemeCssVars(theme: ThemeMode): Record<string, string> {
  if (theme === 'light') {
    return {
      '--color-obsidian-950': '#FFFFFF',
      '--color-obsidian-900': '#FFFFFF',
      '--color-obsidian-850': '#F8FAFC',
      '--color-amber-500': '#D97706',
      '--color-amber-600': '#B45309',
      '--color-ivory-100': '#1E293B',
      '--color-slate-muted': '#334155',
      '--bg-page': '#FFFFFF',
      '--bg-surface': '#FFFFFF',
      '--bg-surface-alt': '#F8FAFC',
      '--bg-card': '#FFFFFF',
      '--bg-card-hover': '#F8FAFC',
      '--bg-input': '#FFFFFF',
      '--bg-footer': '#F8FAFC',
      '--bg-header': 'rgba(255, 255, 255, 0.96)',
      '--text-primary': '#0F172A',
      '--text-body': '#1E293B',
      '--text-secondary': '#1E293B',
      '--text-muted': '#334155',
      '--border-subtle': 'rgba(15, 23, 42, 0.12)',
      '--border-strong': 'rgba(15, 23, 42, 0.22)',
      '--accent-gold': '#B45309',
      '--accent-amber': '#D97706',
    };
  }

  return {
    '--color-obsidian-950': '#0A0A0B',
    '--color-obsidian-900': '#111214',
    '--color-obsidian-850': '#16181D',
    '--color-amber-500': '#F59E0B',
    '--color-amber-600': '#D97706',
    '--color-ivory-100': '#F5F2EB',
    '--color-slate-muted': '#A1A8B3',
    '--bg-page': '#0A0A0B',
    '--bg-surface': '#0B0D10',
    '--bg-surface-alt': '#0E1014',
    '--bg-card': '#111214',
    '--bg-card-hover': '#16181D',
    '--bg-input': '#0A0A0B',
    '--bg-footer': '#070708',
    '--bg-header': 'rgba(10, 10, 11, 0.95)',
    '--text-primary': '#F8FAFC',
    '--text-body': '#F5F2EB',
    '--text-secondary': '#CBD5E1',
    '--text-muted': '#A1A8B3',
    '--border-subtle': 'rgba(255, 255, 255, 0.08)',
    '--border-strong': 'rgba(255, 255, 255, 0.12)',
    '--accent-gold': '#D4AF37',
    '--accent-amber': '#F59E0B',
  };
}
