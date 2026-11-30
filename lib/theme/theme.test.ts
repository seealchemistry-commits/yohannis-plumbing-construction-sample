import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_THEME,
  getThemeCssVars,
  getThemeToggleAriaLabel,
  isSupportedTheme,
  resolveInitialTheme,
  THEME_CSS_VAR_KEYS,
  toggleThemeMode,
} from './theme';

describe('Theme switcher state & CSS variable tokens', () => {
  it('defaults to light mode and validates stored values safely', () => {
    assert.equal(DEFAULT_THEME, 'light');
    assert.equal(isSupportedTheme('dark'), true);
    assert.equal(isSupportedTheme('light'), true);
    assert.equal(isSupportedTheme('sepia'), false);
    assert.equal(resolveInitialTheme(null), 'light');
    assert.equal(resolveInitialTheme('invalid'), 'light');
    assert.equal(resolveInitialTheme('dark'), 'dark');
  });

  it('toggles cleanly between dark and light modes', () => {
    assert.equal(toggleThemeMode('dark'), 'light');
    assert.equal(toggleThemeMode('light'), 'dark');
  });

  it('provides localized accessible toggle labels for English and Amharic', () => {
    assert.match(getThemeToggleAriaLabel('dark', 'en'), /light mode/i);
    assert.match(getThemeToggleAriaLabel('light', 'en'), /dark mode/i);
    assert.match(getThemeToggleAriaLabel('dark', 'am'), /ብርሃን/);
    assert.match(getThemeToggleAriaLabel('light', 'am'), /ጨለማ/);
  });

  it('defines distinct dark and light values for every CSS variable key', () => {
    const darkVars = getThemeCssVars('dark');
    const lightVars = getThemeCssVars('light');

    for (const key of THEME_CSS_VAR_KEYS) {
      assert.ok(darkVars[key]?.length > 0, `Missing dark token ${key}`);
      assert.ok(lightVars[key]?.length > 0, `Missing light token ${key}`);
    }

    assert.notEqual(darkVars['--bg-page'], lightVars['--bg-page']);
    assert.notEqual(darkVars['--text-primary'], lightVars['--text-primary']);
    assert.notEqual(darkVars['--color-obsidian-950'], lightVars['--color-obsidian-950']);
  });
});
