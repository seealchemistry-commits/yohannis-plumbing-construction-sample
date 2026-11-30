import { NextRequest, NextResponse } from 'next/server';
import { isValidEthiopianPhone } from '@/lib/commerce/cart';
import type {
  ContactInput,
  MaintenanceContactDetails,
} from '@/lib/commerce/types';
import { DEFAULT_LOCALE, getTranslations, isSupportedLocale } from '@/lib/i18n';
import { createContactMessage } from '@/lib/store';
import { sendTelegramContactNotification } from '@/lib/telegram/notify';

function sanitizeString(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLength);
}

function parseMaintenanceDetails(
  raw: unknown
): MaintenanceContactDetails | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return undefined;
  }
  const obj = raw as Record<string, unknown>;
  const details: MaintenanceContactDetails = {
    facilityType: sanitizeString(obj.facilityType, 160),
    engagementType: sanitizeString(obj.engagementType, 160),
    location: sanitizeString(obj.location, 200),
    notes: sanitizeString(obj.notes, 2000),
    experience: sanitizeString(obj.experience, 120),
    specialty: sanitizeString(obj.specialty, 200),
    area: sanitizeString(obj.area, 160),
  };

  const hasAnyField = Object.values(details).some((v) => v !== undefined);
  return hasAnyField ? details : undefined;
}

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
    const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const inquiryType =
      body.inquiryType === 'maintenance_client' ||
      body.inquiryType === 'maintenance_technician' ||
      body.inquiryType === 'contact'
        ? body.inquiryType
        : 'contact';
    const maintenanceDetails = parseMaintenanceDetails(body.maintenanceDetails);
    const subject =
      inquiryType !== 'contact' ? rawSubject.slice(0, 200) : rawSubject;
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
      inquiryType,
      maintenanceDetails,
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
      inquiryType: record.inquiryType,
      maintenanceDetails: record.maintenanceDetails,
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
