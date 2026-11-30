import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_LOCALE, getTranslations } from '@/lib/i18n';
import { createContactMessage } from '@/lib/store';
import { processContactSubmission } from '@/lib/telegram/contact-submission';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json().catch(() => null);
    const result = await processContactSubmission(rawBody, {
      persistContact: createContactMessage,
    });

    return NextResponse.json(result.body, { status: result.status });
  } catch {
    return NextResponse.json(
      {
        error: getTranslations(DEFAULT_LOCALE).contact.telegramDeliveryError,
        telegramDelivered: false,
      },
      { status: 500 }
    );
  }
}
