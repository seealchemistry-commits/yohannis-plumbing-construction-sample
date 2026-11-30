import { NextRequest, NextResponse } from 'next/server';
import { isValidEthiopianPhone } from '@/lib/commerce/cart';
import type { ContactInput } from '@/lib/commerce/types';
import { DEFAULT_LOCALE, getTranslations, isSupportedLocale } from '@/lib/i18n';
import { createContactMessage } from '@/lib/store';
import { sendTelegramContactNotification } from '@/lib/telegram/notify';

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.json();
    if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
      return NextResponse.json(
        { error: getTranslations(DEFAULT_LOCALE).validation.fillAllRequired },
        { status: 400 }
      );
    }

    const body = rawBody as Record<string, unknown>;
    const locale =
      typeof body.locale === 'string' && isSupportedLocale(body.locale)
        ? body.locale
        : DEFAULT_LOCALE;
    const t = getTranslations(locale);

    const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
    const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const serviceType =
      typeof body.serviceType === 'string'
        ? body.serviceType.trim().slice(0, 160)
        : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    const fieldErrors: Partial<Record<keyof ContactInput, string>> = {};
    if (fullName.length < 2 || fullName.length > 120) {
      fieldErrors.fullName = t.validation.customerNameRequired;
    }
    if (!isValidEthiopianPhone(phone) || phone.length > 32) {
      fieldErrors.phone = t.validation.invalidPhone;
    }
    if (subject.length < 3 || subject.length > 200) {
      fieldErrors.subject = t.validation.subjectRequired;
    }
    if (message.length < 6 || message.length > 3000) {
      fieldErrors.message = t.validation.messageRequired;
    }

    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          error: t.validation.fillAllRequired,
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await createContactMessage({
      fullName,
      phone,
      serviceType: serviceType || undefined,
      subject,
      message,
    });

    const telegramResult = await sendTelegramContactNotification({
      referenceId: record.id,
      fullName: record.fullName,
      phone: record.phone,
      serviceType: record.serviceType,
      subject: record.subject,
      message: record.message,
      locale,
      submittedAtIso: record.createdAt,
    });

    if (telegramResult.configured && !telegramResult.delivered) {
      return NextResponse.json(
        { error: t.contact.genericError },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        contact: record,
        telegramDelivered: telegramResult.delivered,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: getTranslations(DEFAULT_LOCALE).contact.genericError },
      { status: 500 }
    );
  }
}
