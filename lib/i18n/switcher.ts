import type { Locale } from './types';

export const PRIMARY_TOGGLE_LOCALES: readonly ['en', 'am'] = ['en', 'am'] as const;

/**
 * Toggles cleanly between English ('en') and Amharic ('am').
 * If the current locale is Amharic, switches to English; otherwise switches to Amharic.
 */
export function toggleAmharicEnglish(currentLocale: Locale): Locale {
  return currentLocale === 'am' ? 'en' : 'am';
}

export function getAmharicEnglishToggleLabel(currentLocale: Locale): string {
  return currentLocale === 'am' ? 'EN' : 'አማ';
}

export function getAmharicEnglishToggleAriaLabel(currentLocale: Locale): string {
  return currentLocale === 'am'
    ? 'Switch language to English'
    : 'ቋንቋውን ወደ አማርኛ ቀይር (Switch to Amharic)';
}
