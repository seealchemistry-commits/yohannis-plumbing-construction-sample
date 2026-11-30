import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  getAmharicEnglishToggleAriaLabel,
  getAmharicEnglishToggleLabel,
  PRIMARY_TOGGLE_LOCALES,
  toggleAmharicEnglish,
} from './switcher';

describe('LanguageSwitcher Amharic/English toggle logic', () => {
  it('toggles from English to Amharic and back to English', () => {
    assert.equal(toggleAmharicEnglish('en'), 'am');
    assert.equal(toggleAmharicEnglish('am'), 'en');
  });

  it('toggles from secondary locales (om, ti) directly to Amharic', () => {
    assert.equal(toggleAmharicEnglish('om'), 'am');
    assert.equal(toggleAmharicEnglish('ti'), 'am');
  });

  it('provides accurate short labels and accessible ARIA labels for the active toggle target', () => {
    assert.deepEqual(PRIMARY_TOGGLE_LOCALES, ['en', 'am']);
    assert.equal(getAmharicEnglishToggleLabel('en'), 'አማ');
    assert.equal(getAmharicEnglishToggleLabel('am'), 'EN');
    assert.match(getAmharicEnglishToggleAriaLabel('en'), /Amharic|አማርኛ/);
    assert.match(getAmharicEnglishToggleAriaLabel('am'), /English/);
  });
});
