import type { MaintenanceContactDetails } from '@/lib/commerce/types';

export interface TelegramContactPayload {
  referenceId: string;
  fullName: string;
  phone: string;
  serviceType?: string;
  subject: string;
  message: string;
  locale?: string;
  submittedAtIso?: string;
  inquiryType?: 'contact' | 'maintenance_client' | 'maintenance_technician';
  maintenanceDetails?: MaintenanceContactDetails;
}

export interface TelegramSendResult {
  configured: boolean;
  delivered: boolean;
  httpStatus?: number;
}

const MAX_TELEGRAM_TEXT_LENGTH = 3900;

export function escapeTelegramHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function truncateText(value: string, maxLength: number): string {
  if (value.length <= maxLength) {
    return value;
  }
  return `${value.slice(0, Math.max(0, maxLength - 3))}...`;
}

export function formatTelegramContactMessage(
  payload: TelegramContactPayload
): string {
  const safeRef = escapeTelegramHtml(truncateText(payload.referenceId.trim(), 48));
  const safeName = escapeTelegramHtml(truncateText(payload.fullName.trim(), 120));
  const safePhone = escapeTelegramHtml(truncateText(payload.phone.trim(), 32));
  const safeLocale = escapeTelegramHtml((payload.locale ?? 'en').toUpperCase());
  const safeTimestamp = escapeTelegramHtml(
    payload.submittedAtIso ?? new Date().toISOString()
  );

  if (payload.inquiryType === 'maintenance_client' && payload.maintenanceDetails) {
    const details = payload.maintenanceDetails;
    const safeFacility = escapeTelegramHtml(
      truncateText((details.facilityType ?? '').trim() || 'N/A', 160)
    );
    const safeEngagement = escapeTelegramHtml(
      truncateText((details.engagementType ?? '').trim() || 'N/A', 160)
    );
    const safeLocation = escapeTelegramHtml(
      truncateText((details.location ?? '').trim() || 'N/A', 200)
    );

    const headerLines = [
      '<b>ጥራት ፕላምቢንግ · Dedicated Maintenance Request (/maintenance)</b>',
      `<b>Ref:</b> <code>${safeRef}</code>`,
      `<b>Facility / Property Type (የተቋም ዓይነት):</b> ${safeFacility}`,
      `<b>Service Type (የአገልግሎት ዓይነት):</b> ${safeEngagement}`,
      `<b>Contact Name (የኃላፊ ስም):</b> ${safeName}`,
      `<b>Phone (ስልክ ቁጥር):</b> <code>${safePhone}</code>`,
      `<b>Location / Sub-City (አካባቢ / ክፍለ ከተማ):</b> ${safeLocation}`,
      `<b>Locale:</b> ${safeLocale}`,
      `<b>Submitted:</b> ${safeTimestamp}`,
      '',
      '<b>Notes (ማስታወሻ):</b>',
    ];

    const headerBlock = headerLines.join('\n');
    const remainingForNotes = Math.max(
      120,
      MAX_TELEGRAM_TEXT_LENGTH - headerBlock.length - 16
    );
    const rawNotes = (details.notes ?? '').trim();
    const safeNotes = rawNotes
      ? escapeTelegramHtml(truncateText(rawNotes, remainingForNotes))
      : '<i>None provided</i>';

    return `${headerBlock}\n${safeNotes}`;
  }

  if (payload.inquiryType === 'maintenance_technician' && payload.maintenanceDetails) {
    const details = payload.maintenanceDetails;
    const safeExperience = escapeTelegramHtml(
      truncateText((details.experience ?? '').trim() || 'N/A', 120)
    );
    const safeSpecialty = escapeTelegramHtml(
      truncateText((details.specialty ?? '').trim() || 'N/A', 200)
    );
    const safeArea = escapeTelegramHtml(
      truncateText((details.area ?? '').trim() || 'Not specified', 160)
    );

    const lines = [
      '<b>ጥራት ፕላምቢንግ · Technician Application (/maintenance)</b>',
      `<b>Ref:</b> <code>${safeRef}</code>`,
      `<b>Full Name (ሙሉ ስም):</b> ${safeName}`,
      `<b>Phone (ስልክ ቁጥር):</b> <code>${safePhone}</code>`,
      `<b>Experience (የሥራ ልምድ):</b> ${safeExperience}`,
      `<b>Specialty (ልዩ ሙያ):</b> ${safeSpecialty}`,
      `<b>Area (መኖሪያ አካባቢ):</b> ${safeArea}`,
      `<b>Locale:</b> ${safeLocale}`,
      `<b>Submitted:</b> ${safeTimestamp}`,
    ];

    return lines.join('\n');
  }

  const safeService = payload.serviceType?.trim()
    ? escapeTelegramHtml(truncateText(payload.serviceType.trim(), 160))
    : 'General Plumbing Inquiry';
  const safeSubject = escapeTelegramHtml(truncateText(payload.subject.trim(), 200));

  const headerLines = [
    '<b>ጥራት ፕላምቢንግ · New Website Inquiry</b>',
    `<b>Ref:</b> <code>${safeRef}</code>`,
    `<b>Full Name:</b> ${safeName}`,
    `<b>Phone:</b> <code>${safePhone}</code>`,
    `<b>Service Type:</b> ${safeService}`,
    `<b>Subject:</b> ${safeSubject}`,
    `<b>Locale:</b> ${safeLocale}`,
    `<b>Submitted:</b> ${safeTimestamp}`,
    '',
    '<b>Message:</b>',
  ];

  const headerBlock = headerLines.join('\n');
  const remainingForMessage = Math.max(
    120,
    MAX_TELEGRAM_TEXT_LENGTH - headerBlock.length - 16
  );
  const safeMessage = escapeTelegramHtml(
    truncateText(payload.message.trim(), remainingForMessage)
  );

  return `${headerBlock}\n${safeMessage}`;
}

function isPlaceholderSecret(value: string | undefined): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  if (!trimmed) return true;
  return (
    trimmed === 'MY_TELEGRAM_BOT_TOKEN' ||
    trimmed === 'MY_TELEGRAM_CHAT_ID' ||
    trimmed === 'YOUR_TELEGRAM_BOT_TOKEN' ||
    trimmed === 'YOUR_TELEGRAM_CHAT_ID'
  );
}

export interface TelegramConfig {
  botToken?: string;
  chatId?: string;
}

export async function sendTelegramContactNotification(
  payload: TelegramContactPayload,
  options?: {
    config?: TelegramConfig;
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
  }
): Promise<TelegramSendResult> {
  const botToken = (
    options?.config?.botToken ?? process.env.TELEGRAM_BOT_TOKEN
  )?.trim();
  const chatId = (
    options?.config?.chatId ?? process.env.TELEGRAM_CHAT_ID
  )?.trim();

  if (isPlaceholderSecret(botToken) || isPlaceholderSecret(chatId)) {
    return {
      configured: false,
      delivered: false,
    };
  }

  const fetchFn = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? 5000;
  const endpoint = `https://api.telegram.org/bot${encodeURIComponent(botToken!)}/sendMessage`;
  const text = formatTelegramContactMessage(payload);

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      return {
        configured: true,
        delivered: false,
        httpStatus: response.status,
      };
    }

    const body = (await response.json().catch(() => null)) as {
      ok?: boolean;
    } | null;

    return {
      configured: true,
      delivered: Boolean(body?.ok),
      httpStatus: response.status,
    };
  } catch {
    return {
      configured: true,
      delivered: false,
    };
  }
}
