import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { getTranslations } from '../i18n';
import { getContactFieldVisualState } from './contact-validation';

const validationEn = getTranslations('en').validation;
const validationAm = getTranslations('am').validation;

describe('getContactFieldVisualState real-time contact validation', () => {
  it('returns idle on untouched empty fields', () => {
    assert.deepEqual(
      getContactFieldVisualState('fullName', '', validationEn),
      { status: 'idle', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('phone', '', validationEn),
      { status: 'idle', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('subject', '', validationEn),
      { status: 'idle', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('message', '', validationEn),
      { status: 'idle', error: null }
    );
  });

  it('returns invalid during typing or blur when input does not satisfy rules', () => {
    const shortName = getContactFieldVisualState('fullName', 'A', validationEn);
    assert.equal(shortName.status, 'invalid');
    assert.equal(shortName.error, validationEn.customerNameRequired);

    const badPhone = getContactFieldVisualState('phone', '09123', validationAm);
    assert.equal(badPhone.status, 'invalid');
    assert.equal(badPhone.error, validationAm.invalidPhone);

    const emptyTouchedMsg = getContactFieldVisualState('message', '', validationEn, {
      touched: true,
    });
    assert.equal(emptyTouchedMsg.status, 'invalid');
    assert.equal(emptyTouchedMsg.error, validationEn.messageRequired);

    const shortSubject = getContactFieldVisualState('subject', 'Hi', validationEn, {
      touched: true,
    });
    assert.equal(shortSubject.status, 'invalid');
    assert.equal(shortSubject.error, validationEn.subjectRequired);
  });

  it('returns valid immediately once fields meet validation thresholds and clears server errors', () => {
    assert.deepEqual(
      getContactFieldVisualState('fullName', 'Abebe', validationEn, {
        touched: true,
        serverError: 'Stale error',
      }),
      { status: 'valid', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('phone', '0912453752', validationEn, {
        touched: true,
      }),
      { status: 'valid', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('subject', 'PP-R Piping', validationEn),
      { status: 'valid', error: null }
    );
    assert.deepEqual(
      getContactFieldVisualState('message', 'Need full kitchen piping', validationEn),
      { status: 'valid', error: null }
    );
  });

  it('keeps empty subject idle on blur since subject defaults on submit', () => {
    assert.deepEqual(
      getContactFieldVisualState('subject', '', validationEn, { touched: true }),
      { status: 'idle', error: null }
    );
  });
});
