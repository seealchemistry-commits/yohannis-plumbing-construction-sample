import { generateReferenceCode } from '@/lib/booking/schedule';
import { isValidEthiopianPhone } from '@/lib/commerce/cart';
import type {
  ContactInput,
  ContactRecord,
  MaintenanceContactDetails,
} from '@/lib/commerce/types';
import { DEFAULT_LOCALE, getTranslations, isSupportedLocale } from '@/lib/i18n';
import {
  sendTelegramContactNotification,
  type TelegramContactPayload,
  type TelegramSendResult,
} from './notify';

export interface ContactSubmissionResult {
  status: number;
  body: {
    contact?: ContactRecord;
    telegramDelivered: boolean;
    error?: string;
    fieldErrors?: Partial<Record<keyof ContactInput, string>>;
  };
}

export interface ContactSubmissionDeps {
  sendTelegram?: (payload: TelegramContactPayload) => Promise<TelegramSendResult>;
  persistContact?: (
    input: ContactInput,
    overrides?: { id?: string; createdAt?: string }
  ) => Promise<ContactRecord>;
  createId?: () => string;
  nowIso?: () => string;
}

function sanitizeString(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLength);
}

export function parseMaintenanceDetails(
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

export async function processContactSubmission(
  rawBody: unknown,
  deps: ContactSubmissionDeps = {}
): Promise<ContactSubmissionResult> {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return {
      status: 400,
      body: {
        error: getTranslations(DEFAULT_LOCALE).validation.fillAllRequired,
        telegramDelivered: false,
      },
    };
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
    return {
      status: 400,
      body: {
        error: t.validation.fillAllRequired,
        fieldErrors,
        telegramDelivered: false,
      },
    };
  }

  const referenceId = deps.createId?.() ?? generateReferenceCode('MSG');
  const submittedAtIso = deps.nowIso?.() ?? new Date().toISOString();
  const sendTelegram = deps.sendTelegram ?? sendTelegramContactNotification;

  const telegramResult = await sendTelegram({
    referenceId,
    fullName,
    phone,
    serviceType: serviceType || undefined,
    subject,
    message,
    locale,
    submittedAtIso,
    inquiryType,
    maintenanceDetails,
  });

  if (!telegramResult.configured) {
    return {
      status: 503,
      body: {
        error: t.contact.telegramNotConfiguredError,
        telegramDelivered: false,
      },
    };
  }

  if (!telegramResult.delivered) {
    return {
      status: 502,
      body: {
        error: t.contact.telegramDeliveryError,
        telegramDelivered: false,
      },
    };
  }

  const normalizedInput: ContactInput = {
    fullName,
    phone,
    serviceType: serviceType || undefined,
    subject,
    message,
    inquiryType,
    maintenanceDetails,
  };

  const contactRecord: ContactRecord = deps.persistContact
    ? await deps.persistContact(normalizedInput, {
        id: referenceId,
        createdAt: submittedAtIso,
      })
    : {
        ...normalizedInput,
        id: referenceId,
        createdAt: submittedAtIso,
      };

  return {
    status: 201,
    body: {
      contact: contactRecord,
      telegramDelivered: true,
    },
  };
}
