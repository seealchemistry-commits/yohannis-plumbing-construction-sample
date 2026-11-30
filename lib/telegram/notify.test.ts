import test from 'node:test';
import assert from 'node:assert/strict';
import {
  escapeTelegramHtml,
  formatTelegramContactMessage,
  sendTelegramContactNotification,
} from './notify';

test('escapeTelegramHtml neutralizes HTML special characters', () => {
  assert.equal(
    escapeTelegramHtml('<script>alert("xss") & \'test\'</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;) &amp; &#39;test&#39;&lt;/script&gt;'
  );
});

test('formatTelegramContactMessage includes all submitted inquiry fields safely', () => {
  const formatted = formatTelegramContactMessage({
    referenceId: 'MSG-123456',
    fullName: 'Abebe <Bikila>',
    phone: '0911223344',
    serviceType: 'Complete Plumbing Work',
    subject: 'New building risers & valves',
    message: 'Need site visit at Bole & Kazanchis > 4th floor.',
    locale: 'en',
    submittedAtIso: '2026-11-30T10:00:00.000Z',
  });

  assert.match(formatted, /MSG-123456/);
  assert.match(formatted, /Abebe &lt;Bikila&gt;/);
  assert.match(formatted, /0911223344/);
  assert.match(formatted, /Complete Plumbing Work/);
  assert.match(formatted, /New building risers &amp; valves/);
  assert.match(formatted, /Bole &amp; Kazanchis &gt; 4th floor\./);
});

test('sendTelegramContactNotification skips gracefully when credentials are absent', async () => {
  let called = false;
  const result = await sendTelegramContactNotification(
    {
      referenceId: 'MSG-100',
      fullName: 'Sara Tesfaye',
      phone: '0911223344',
      serviceType: 'Emergency Leak Repair',
      subject: 'Burst pipe',
      message: 'Water leak in basement manifold.',
    },
    {
      config: { botToken: '', chatId: '' },
      fetchImpl: async () => {
        called = true;
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      },
    }
  );

  assert.equal(called, false);
  assert.deepEqual(result, { configured: false, delivered: false });
});

test('sendTelegramContactNotification posts formatted payload to Telegram Bot API', async () => {
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const result = await sendTelegramContactNotification(
    {
      referenceId: 'MSG-200',
      fullName: 'Dawit Hailu',
      phone: '+251912453752',
      serviceType: 'Booster Pump & Risers',
      subject: 'Pump room commissioning',
      message: 'Please quote triplex booster pump setup.',
      locale: 'am',
    },
    {
      config: { botToken: '123456:ABC-DEF', chatId: '-10099887766' },
      fetchImpl: async (input, init) => {
        capturedUrl = String(input);
        capturedInit = init;
        return new Response(JSON.stringify({ ok: true, result: { message_id: 42 } }), {
          status: 200,
        });
      },
    }
  );

  assert.equal(
    capturedUrl,
    'https://api.telegram.org/bot123456%3AABC-DEF/sendMessage'
  );
  assert.equal(capturedInit?.method, 'POST');
  const parsedBody = JSON.parse(String(capturedInit?.body)) as {
    chat_id: string;
    parse_mode: string;
    text: string;
  };
  assert.equal(parsedBody.chat_id, '-10099887766');
  assert.equal(parsedBody.parse_mode, 'HTML');
  assert.match(parsedBody.text, /Dawit Hailu/);
  assert.match(parsedBody.text, /Booster Pump &amp; Risers/);
  assert.deepEqual(result, { configured: true, delivered: true, httpStatus: 200 });
});

test('sendTelegramContactNotification handles Telegram HTTP failure without throwing', async () => {
  const result = await sendTelegramContactNotification(
    {
      referenceId: 'MSG-300',
      fullName: 'Hanna Bekele',
      phone: '0911001122',
      subject: 'Inspection',
      message: 'Checking bathroom mixer valves.',
    },
    {
      config: { botToken: '123456:ABC-DEF', chatId: '-10099887766' },
      fetchImpl: async () =>
        new Response(JSON.stringify({ ok: false, description: 'Unauthorized' }), {
          status: 401,
        }),
    }
  );

  assert.deepEqual(result, { configured: true, delivered: false, httpStatus: 401 });
});
