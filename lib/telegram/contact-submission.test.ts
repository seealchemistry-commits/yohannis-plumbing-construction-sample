import test from 'node:test';
import assert from 'node:assert/strict';
import { processContactSubmission } from './contact-submission';

test('processContactSubmission returns 503 and skips persisting when Telegram credentials are not configured', async () => {
  let persisted = false;
  const res = await processContactSubmission(
    {
      fullName: 'Abebe Kebede',
      phone: '0912453752',
      serviceType: 'Complete Plumbing Work',
      subject: 'New building quote',
      message: 'Need complete PP-R installation in Bole.',
      locale: 'en',
    },
    {
      sendTelegram: async () => ({ configured: false, delivered: false }),
      persistContact: async (input) => {
        persisted = true;
        return { ...input, id: 'MSG-NOPE', createdAt: '2026-11-30T14:00:00.000Z' };
      },
    }
  );

  assert.equal(res.status, 503);
  assert.equal(res.body.telegramDelivered, false);
  assert.equal(res.body.contact, undefined);
  assert.match(res.body.error ?? '', /not configured/i);
  assert.equal(persisted, false);
});

test('processContactSubmission returns 502 and clear error when Telegram API delivery fails', async () => {
  let persisted = false;
  const res = await processContactSubmission(
    {
      fullName: 'Abebe Kebede',
      phone: '0912453752',
      serviceType: 'Maintenance',
      subject: 'Maintenance Request',
      message: 'Routine hotel riser maintenance',
      inquiryType: 'maintenance_client',
      maintenanceDetails: {
        facilityType: 'Hotel / Hospitality',
        engagementType: 'Permanent',
        location: 'Bole',
        notes: 'Night shift',
      },
      locale: 'am',
    },
    {
      sendTelegram: async () => ({
        configured: true,
        delivered: false,
        httpStatus: 500,
      }),
      persistContact: async (input) => {
        persisted = true;
        return { ...input, id: 'MSG-NOPE', createdAt: '2026-11-30T14:00:00.000Z' };
      },
    }
  );

  assert.equal(res.status, 502);
  assert.equal(res.body.telegramDelivered, false);
  assert.equal(res.body.contact, undefined);
  assert.match(res.body.error ?? '', /Telegram/);
  assert.equal(persisted, false);
});

test('processContactSubmission persists and returns 201 only when Telegram delivery succeeds for main form', async () => {
  let sentRef = '';
  const res = await processContactSubmission(
    {
      fullName: 'Sara Tesfaye',
      phone: '+251912453752',
      serviceType: 'Emergency Plumbing',
      subject: 'Burst riser pipe',
      message: 'Active leak in ground floor utility shaft.',
      locale: 'en',
    },
    {
      createId: () => 'MSG-771122',
      nowIso: () => '2026-11-30T14:40:00.000Z',
      sendTelegram: async (payload) => {
        sentRef = payload.referenceId;
        return { configured: true, delivered: true, httpStatus: 200 };
      },
      persistContact: async (input, overrides) => ({
        ...input,
        id: overrides?.id ?? 'ERR',
        createdAt: overrides?.createdAt ?? 'ERR',
      }),
    }
  );

  assert.equal(res.status, 201);
  assert.equal(res.body.telegramDelivered, true);
  assert.equal(sentRef, 'MSG-771122');
  assert.equal(res.body.contact?.id, 'MSG-771122');
  assert.equal(res.body.contact?.inquiryType, 'contact');
});

test('processContactSubmission forwards all /maintenance client details to Telegram and returns 201 on success', async () => {
  let capturedInquiryType = '';
  let capturedLocation = '';

  const res = await processContactSubmission(
    {
      fullName: 'ዳዊት ኃይሉ',
      phone: '0912453752',
      serviceType: 'ሆቴል / እንግዳ ማረፊያ · ቋሚ',
      subject: 'Maintenance Request: ሆቴል / እንግዳ ማረፊያ (ቦሌ)',
      message: 'Facility: ሆቴል | Location: ቦሌ',
      inquiryType: 'maintenance_client',
      maintenanceDetails: {
        facilityType: 'ሆቴል / እንግዳ ማረፊያ',
        engagementType: 'ቋሚ',
        location: 'ቦሌ',
        notes: 'Need daily shift inspection',
      },
      locale: 'am',
    },
    {
      createId: () => 'MSG-MNT-99',
      nowIso: () => '2026-11-30T14:42:00.000Z',
      sendTelegram: async (payload) => {
        capturedInquiryType = payload.inquiryType ?? '';
        capturedLocation = payload.maintenanceDetails?.location ?? '';
        return { configured: true, delivered: true, httpStatus: 200 };
      },
      persistContact: async (input, overrides) => ({
        ...input,
        id: overrides?.id ?? 'ERR',
        createdAt: overrides?.createdAt ?? 'ERR',
      }),
    }
  );

  assert.equal(res.status, 201);
  assert.equal(res.body.telegramDelivered, true);
  assert.equal(capturedInquiryType, 'maintenance_client');
  assert.equal(capturedLocation, 'ቦሌ');
  assert.equal(res.body.contact?.id, 'MSG-MNT-99');
});

test('processContactSubmission returns 400 with fieldErrors without calling Telegram when validation fails', async () => {
  let telegramCalled = false;
  const res = await processContactSubmission(
    {
      fullName: 'A',
      phone: '123',
      subject: 'Hi',
      message: 'Short',
      locale: 'en',
    },
    {
      sendTelegram: async () => {
        telegramCalled = true;
        return { configured: true, delivered: true, httpStatus: 200 };
      },
    }
  );

  assert.equal(res.status, 400);
  assert.equal(res.body.telegramDelivered, false);
  assert.equal(telegramCalled, false);
  assert.ok(res.body.fieldErrors?.fullName);
  assert.ok(res.body.fieldErrors?.phone);
  assert.ok(res.body.fieldErrors?.subject);
  assert.ok(res.body.fieldErrors?.message);
});
