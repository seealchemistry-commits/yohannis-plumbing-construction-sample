import { isValidEthiopianPhone } from './cart';
import type { ContactInput } from './types';

export type ContactFieldKey = keyof ContactInput;
export type FieldValidationStatus = 'idle' | 'valid' | 'invalid';

export interface ContactFieldValidationMessages {
  customerNameRequired: string;
  invalidPhone: string;
  subjectRequired: string;
  messageRequired: string;
}

export interface ContactFieldVisualState {
  status: FieldValidationStatus;
  error: string | null;
}

export function getContactFieldVisualState(
  field: ContactFieldKey,
  value: string,
  messages: ContactFieldValidationMessages,
  options: {
    touched?: boolean;
    serverError?: string | null;
  } = {}
): ContactFieldVisualState {
  const trimmed = value.trim();
  const hasInput = value.length > 0;
  const shouldShowError = Boolean(options.touched || options.serverError || hasInput);

  switch (field) {
    case 'fullName': {
      if (trimmed.length >= 2) {
        return { status: 'valid', error: null };
      }
      if (shouldShowError) {
        return {
          status: 'invalid',
          error: options.serverError || messages.customerNameRequired,
        };
      }
      return { status: 'idle', error: null };
    }

    case 'phone': {
      if (isValidEthiopianPhone(value)) {
        return { status: 'valid', error: null };
      }
      if (shouldShowError) {
        return {
          status: 'invalid',
          error: options.serverError || messages.invalidPhone,
        };
      }
      return { status: 'idle', error: null };
    }

    case 'subject': {
      if (trimmed.length >= 3) {
        return { status: 'valid', error: null };
      }
      if (trimmed.length > 0 || options.serverError) {
        return {
          status: 'invalid',
          error: options.serverError || messages.subjectRequired,
        };
      }
      return { status: 'idle', error: null };
    }

    case 'message': {
      if (trimmed.length >= 6) {
        return { status: 'valid', error: null };
      }
      if (shouldShowError) {
        return {
          status: 'invalid',
          error: options.serverError || messages.messageRequired,
        };
      }
      return { status: 'idle', error: null };
    }

    case 'serviceType':
    default: {
      return {
        status: trimmed.length > 0 ? 'valid' : 'idle',
        error: null,
      };
    }
  }
}
