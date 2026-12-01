'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Siren,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { isValidEthiopianPhone } from '@/lib/commerce/cart';
import {
  getContactFieldVisualState,
  type FieldValidationStatus,
} from '@/lib/commerce/contact-validation';
import type { ContactInput } from '@/lib/commerce/types';
import { COMPANY_INFO } from '@/lib/data/catalog';
import { useLanguage } from '@/lib/i18n/context';
import tiratLogoMark from '../public/assets/tirat-logo-mark.png';
import AnimatedSuccessCheck from './AnimatedSuccessCheck';
import FooterSocialSection from './FooterSocialSection';
import ScrollReveal from './ScrollReveal';

export interface QuotePreset {
  version: number;
  serviceOption: string;
  subject: string;
  message: string;
}

interface EmergencyAndContactSectionProps {
  quotePreset: QuotePreset | null;
  onEmergencyDispatch: () => void;
  onRequestQuoteFocus: () => void;
}

interface QuoteFormInnerProps {
  initialService: string;
  initialSubject: string;
  initialMessage: string;
  fullName: string;
  phone: string;
  onChangeFullName: (val: string) => void;
  onChangePhone: (val: string) => void;
  onResetSharedFields: () => void;
}

function QuoteFormInner({
  initialService,
  initialSubject,
  initialMessage,
  fullName,
  phone,
  onChangeFullName,
  onChangePhone,
  onResetSharedFields,
}: QuoteFormInnerProps) {
  const { locale, t } = useLanguage();
  const formCopy = t.contractor.quoteForm;
  const serviceOptions = [
    {
      index: 0 as const,
      label: t.contractor.services.unifiedTitle,
      Icon: Wrench,
      iconBadgeClass:
        'border-[#F59E0B]/30 bg-[#F59E0B]/10 text-[#F59E0B]',
    },
    {
      index: 1 as const,
      label: formCopy.emergencySubjectDefault,
      Icon: Siren,
      iconBadgeClass:
        'border-rose-400/30 bg-rose-500/15 text-rose-400',
    },
  ];

  const [selectedServiceIndex, setSelectedServiceIndex] = useState<0 | 1>(
    initialService === formCopy.emergencySubjectDefault ? 1 : 0
  );
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false);
  const serviceDropdownRef = useRef<HTMLDivElement>(null);
  const selectedOption = serviceOptions[selectedServiceIndex] ?? serviceOptions[0];
  const selectedService = selectedOption.label;
  const SelectedOptionIcon = selectedOption.Icon;

  useEffect(() => {
    if (!serviceMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        serviceDropdownRef.current &&
        !serviceDropdownRef.current.contains(event.target as Node)
      ) {
        setServiceMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServiceMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [serviceMenuOpen]);

  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState(initialMessage);
  const [touchedFields, setTouchedFields] = useState<
    Partial<Record<keyof ContactInput, boolean>>
  >({});
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactInput, string>>
  >({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sentRefId, setSentRefId] = useState<string | null>(null);

  const markFieldTouched = (field: keyof ContactInput) => {
    setTouchedFields((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  };

  const clearServerFieldError = (field: keyof ContactInput) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const fullNameVisual = getContactFieldVisualState(
    'fullName',
    fullName,
    t.validation,
    { touched: touchedFields.fullName, serverError: fieldErrors.fullName }
  );
  const phoneVisual = getContactFieldVisualState('phone', phone, t.validation, {
    touched: touchedFields.phone,
    serverError: fieldErrors.phone,
  });
  const subjectVisual = getContactFieldVisualState(
    'subject',
    subject,
    t.validation,
    { touched: touchedFields.subject, serverError: fieldErrors.subject }
  );
  const messageVisual = getContactFieldVisualState(
    'message',
    message,
    t.validation,
    { touched: touchedFields.message, serverError: fieldErrors.message }
  );

  const getInputBorderClass = (status: FieldValidationStatus): string => {
    switch (status) {
      case 'valid':
        return 'border-emerald-500/60 bg-emerald-950/20 focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400/25';
      case 'invalid':
        return 'border-red-500/75 bg-[#0A0A0B] focus:border-red-400 focus:ring-1 focus:ring-red-400/25';
      default:
        return 'border-white/[0.12] bg-[#0A0A0B] focus:border-[#F59E0B]';
    }
  };

  const handleServiceSelectChange = (nextIndex: 0 | 1) => {
    const nextOption = serviceOptions[nextIndex];
    setSelectedServiceIndex(nextIndex);
    setServiceMenuOpen(false);
    if (!subject.trim()) {
      setSubject(`${formCopy.quoteSubjectPrefix}: ${nextOption.label}`);
      clearServerFieldError('subject');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSentRefId(null);

    const effectiveSubject =
      subject.trim() || `${formCopy.quoteSubjectPrefix}: ${selectedService}`;

    const errs: Partial<Record<keyof ContactInput, string>> = {};
    if (fullName.trim().length < 2) {
      errs.fullName = t.validation.customerNameRequired;
    }
    if (!isValidEthiopianPhone(phone)) {
      errs.phone = t.validation.invalidPhone;
    }
    if (effectiveSubject.length < 3) {
      errs.subject = t.validation.subjectRequired;
    }
    if (message.trim().length < 6) {
      errs.message = t.validation.messageRequired;
    }

    if (Object.keys(errs).length > 0) {
      setTouchedFields({
        fullName: true,
        phone: true,
        subject: true,
        message: true,
      });
      setFieldErrors(errs);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          phone,
          serviceType: selectedService,
          subject: effectiveSubject,
          message: message.trim(),
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        contact?: { id: string };
        telegramDelivered?: boolean;
        error?: string;
        fieldErrors?: Partial<Record<keyof ContactInput, string>>;
      };

      if (!res.ok || !data.contact || data.telegramDelivered !== true) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitError(data.error ?? t.contact.telegramDeliveryError);
        return;
      }

      setSentRefId(data.contact.id);
      setTouchedFields({});
      setFieldErrors({});
      onResetSharedFields();
      setSubject('');
      setMessage('');
    } catch {
      setSubmitError(t.contact.networkError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h3 className="text-lg font-bold text-[#F8FAFC]">
        {t.contact.formTitle}
      </h3>

      {submitError && (
        <p
          role="alert"
          data-testid="quote-error-banner"
          className="rounded-xl border border-red-500/40 bg-red-950/40 px-3.5 py-2.5 text-xs text-red-200"
        >
          {submitError}
        </p>
      )}

      <AnimatePresence mode="wait">
        {sentRefId && (
          <motion.div
            key={sentRefId}
            role="status"
            data-testid="quote-success-banner"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#0A0A0B] px-4 py-4 shadow-[0_14px_32px_-16px_rgba(212,175,55,0.4)] ring-1 ring-inset ring-[#D4AF37]/20"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-transparent"
            />
            <motion.div
              aria-hidden="true"
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: '130%', opacity: [0, 0.35, 0] }}
              transition={{ duration: 0.9, delay: 0.12, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#D4AF37]/15 to-transparent"
            />
            <div className="relative flex items-center gap-3.5 text-xs leading-relaxed text-[#F5F2EB]">
              <AnimatedSuccessCheck
                key={`quote-check-${sentRefId}`}
                variant="gold"
                size="md"
              />
              <div className="min-w-0">
                <span>
                  {t.contact.successMessagePrefix}{' '}
                  <strong className="font-mono font-bold text-[#F5D77F]">
                    {sentRefId}
                  </strong>
                  {t.contact.successMessageSuffix}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-[#F5F2EB]"
          >
            {t.contact.fullNameLabel}
          </label>
          <div className="relative mt-2">
            <input
              id="contact-name"
              type="text"
              value={fullName}
              data-validation-state={fullNameVisual.status}
              aria-invalid={fullNameVisual.status === 'invalid'}
              aria-describedby={
                fullNameVisual.error ? 'contact-name-error' : undefined
              }
              onChange={(e) => {
                onChangeFullName(e.target.value);
                clearServerFieldError('fullName');
                if (e.target.value.length > 0) markFieldTouched('fullName');
              }}
              onBlur={() => markFieldTouched('fullName')}
              placeholder={t.contact.fullNamePlaceholder}
              className={`min-h-[44px] w-full rounded-xl border py-2 pr-10 pl-3.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A8B3]/50 transition-colors duration-200 focus:outline-none ${getInputBorderClass(
                fullNameVisual.status
              )}`}
            />
            {fullNameVisual.status === 'valid' && (
              <CheckCircle2
                data-testid="contact-name-valid-icon"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-emerald-400"
                aria-hidden="true"
              />
            )}
            {fullNameVisual.status === 'invalid' && (
              <AlertCircle
                data-testid="contact-name-error-icon"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-400"
                aria-hidden="true"
              />
            )}
          </div>
          {fullNameVisual.error && (
            <p id="contact-name-error" className="mt-1 text-xs text-red-400">
              {fullNameVisual.error}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-[#F5F2EB]"
          >
            {t.contact.phoneInputLabel}
          </label>
          <div className="relative mt-2">
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              data-validation-state={phoneVisual.status}
              aria-invalid={phoneVisual.status === 'invalid'}
              aria-describedby={
                phoneVisual.error ? 'contact-phone-error' : undefined
              }
              onChange={(e) => {
                onChangePhone(e.target.value);
                clearServerFieldError('phone');
                if (e.target.value.length > 0) markFieldTouched('phone');
              }}
              onBlur={() => markFieldTouched('phone')}
              placeholder={t.contact.phoneInputPlaceholder}
              className={`min-h-[44px] w-full rounded-xl border py-2 pr-10 pl-3.5 font-mono text-sm text-[#F8FAFC] placeholder:text-[#A1A8B3]/50 transition-colors duration-200 focus:outline-none ${getInputBorderClass(
                phoneVisual.status
              )}`}
            />
            {phoneVisual.status === 'valid' && (
              <CheckCircle2
                data-testid="contact-phone-valid-icon"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-emerald-400"
                aria-hidden="true"
              />
            )}
            {phoneVisual.status === 'invalid' && (
              <AlertCircle
                data-testid="contact-phone-error-icon"
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-400"
                aria-hidden="true"
              />
            )}
          </div>
          {phoneVisual.error && (
            <p id="contact-phone-error" className="mt-1 text-xs text-red-400">
              {phoneVisual.error}
            </p>
          )}
        </div>
      </div>

      <div ref={serviceDropdownRef} className="relative z-20">
        <label
          id="quote-service-label"
          htmlFor="quote-service-select"
          className="block text-xs font-semibold text-[#F5F2EB]"
        >
          {formCopy.serviceFieldLabel}
        </label>
        <button
          id="quote-service-select"
          type="button"
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={serviceMenuOpen}
          aria-controls="quote-service-listbox"
          aria-labelledby="quote-service-label quote-service-select"
          onClick={() => setServiceMenuOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setServiceMenuOpen(true);
            }
          }}
          className={`mt-2 flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl border bg-[#0A0A0B] px-3 py-2 text-left text-sm text-[#F8FAFC] transition-colors focus:outline-none ${
            serviceMenuOpen
              ? 'border-[#F59E0B] ring-1 ring-[#F59E0B]/30'
              : 'border-white/[0.12] hover:border-white/[0.24] focus:border-[#F59E0B]'
          }`}
        >
          <span className="flex min-w-0 items-center gap-2.5">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${selectedOption.iconBadgeClass}`}
              aria-hidden="true"
            >
              <SelectedOptionIcon className="h-3.5 w-3.5" />
            </span>
            <span className="truncate font-medium">{selectedOption.label}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-[#A1A8B3] transition-transform duration-200 ${
              serviceMenuOpen ? 'rotate-180 text-[#F59E0B]' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <AnimatePresence>
          {serviceMenuOpen && (
            <motion.ul
              id="quote-service-listbox"
              role="listbox"
              aria-labelledby="quote-service-label"
              initial={{ opacity: 0, y: -4, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.99 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              className="absolute right-0 left-0 z-30 mt-2 space-y-1 rounded-xl border border-[#D4AF37]/30 bg-[#0F1115] p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
            >
              {serviceOptions.map((opt) => {
                const OptionIcon = opt.Icon;
                const isSelected = selectedServiceIndex === opt.index;
                return (
                  <li key={opt.index} role="none">
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => handleServiceSelectChange(opt.index)}
                      className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2.5 text-left text-sm transition-colors duration-200 ease-out focus-visible:outline-none ${
                        isSelected
                          ? 'bg-[#F59E0B]/12 text-[#F8FAFC] hover:bg-[#F59E0B]/20 focus-visible:bg-[#F59E0B]/20'
                          : 'text-[#CBD5E1] hover:bg-[#1C1F26] hover:text-[#F8FAFC] focus-visible:bg-[#1C1F26] focus-visible:text-[#F8FAFC]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border ${opt.iconBadgeClass}`}
                          aria-hidden="true"
                        >
                          <OptionIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-snug font-medium">
                          {opt.label}
                        </span>
                      </span>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold text-[#F5F2EB]"
        >
          {t.contact.subjectLabel}
        </label>
        <div className="relative mt-2">
          <input
            id="contact-subject"
            type="text"
            value={subject}
            data-validation-state={subjectVisual.status}
            aria-invalid={subjectVisual.status === 'invalid'}
            aria-describedby={
              subjectVisual.error ? 'contact-subject-error' : undefined
            }
            onChange={(e) => {
              setSubject(e.target.value);
              clearServerFieldError('subject');
              if (e.target.value.length > 0) markFieldTouched('subject');
            }}
            onBlur={() => markFieldTouched('subject')}
            placeholder={t.contact.subjectPlaceholder}
            className={`min-h-[44px] w-full rounded-xl border py-2 pr-10 pl-3.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A8B3]/50 transition-colors duration-200 focus:outline-none ${getInputBorderClass(
              subjectVisual.status
            )}`}
          />
          {subjectVisual.status === 'valid' && (
            <CheckCircle2
              data-testid="contact-subject-valid-icon"
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-emerald-400"
              aria-hidden="true"
            />
          )}
          {subjectVisual.status === 'invalid' && (
            <AlertCircle
              data-testid="contact-subject-error-icon"
              className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-red-400"
              aria-hidden="true"
            />
          )}
        </div>
        {subjectVisual.error && (
          <p id="contact-subject-error" className="mt-1 text-xs text-red-400">
            {subjectVisual.error}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-[#F5F2EB]"
        >
          {t.contact.messageLabel}
        </label>
        <div className="relative mt-2">
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            data-validation-state={messageVisual.status}
            aria-invalid={messageVisual.status === 'invalid'}
            aria-describedby={
              messageVisual.error ? 'contact-message-error' : undefined
            }
            onChange={(e) => {
              setMessage(e.target.value);
              clearServerFieldError('message');
              if (e.target.value.length > 0) markFieldTouched('message');
            }}
            onBlur={() => markFieldTouched('message')}
            placeholder={t.contact.messagePlaceholder}
            className={`w-full rounded-xl border py-2.5 pr-10 pl-3.5 text-sm text-[#F8FAFC] placeholder:text-[#A1A8B3]/50 transition-colors duration-200 focus:outline-none ${getInputBorderClass(
              messageVisual.status
            )}`}
          />
          {messageVisual.status === 'valid' && (
            <CheckCircle2
              data-testid="contact-message-valid-icon"
              className="pointer-events-none absolute top-3.5 right-3 h-4 w-4 text-emerald-400"
              aria-hidden="true"
            />
          )}
          {messageVisual.status === 'invalid' && (
            <AlertCircle
              data-testid="contact-message-error-icon"
              className="pointer-events-none absolute top-3.5 right-3 h-4 w-4 text-red-400"
              aria-hidden="true"
            />
          )}
        </div>
        {messageVisual.error && (
          <p id="contact-message-error" className="mt-1 text-xs text-red-400">
            {messageVisual.error}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        data-testid="quote-submit-btn"
        className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-7 py-3 text-sm font-bold text-[#0A0A0B] transition-colors hover:bg-[#D97706] disabled:opacity-60"
      >
        <span>{submitting ? t.contact.sendingBtn : t.contact.sendBtn}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export default function EmergencyAndContactSection({
  quotePreset,
  onEmergencyDispatch,
  onRequestQuoteFocus,
}: EmergencyAndContactSectionProps) {
  const { t } = useLanguage();
  const emergencyCopy = t.contractor.emergencyBanner;
  const closingCopy = t.contractor.closingCta;
  const navCopy = t.contractor.nav;
  const footerCopy = t.contractor.footer;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');

  const formKey = quotePreset?.version ?? 0;

  return (
    <>
      {/* Section 7: Interactive Quote Request Form, Office Contact & Map */}
      <section
        id="contact"
        className="border-b border-white/[0.08] bg-[#0B0D10] py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          {/* Closing CTA Intro */}
          <ScrollReveal className="flex flex-col gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
                {closingCopy.eyebrow}
              </p>
              <h2 className="mt-2.5 text-balance text-2xl font-bold leading-snug tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl">
                {closingCopy.headline}
              </h2>
              <p className="mt-3.5 text-sm leading-[1.75] text-[#A1A8B3] sm:text-base">
                {closingCopy.subcopy}
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestQuoteFocus}
              className="inline-flex min-h-[48px] shrink-0 items-center gap-2 self-start rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0B0D10] transition-colors hover:bg-[#E5C158] lg:self-end whitespace-nowrap"
            >
              <span>{closingCopy.primaryBtn}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </ScrollReveal>

          {/* Two-Column Office Contact + Quote Form */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <ScrollReveal variant="fade-left" className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
                {t.contact.eyebrow}
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#F8FAFC]">
                {t.contact.heading}
              </h3>
              <p className="mt-3 text-sm leading-[1.75] text-[#A1A8B3]">
                {t.contact.description}
              </p>

              <dl className="mt-6 space-y-4 border-t border-white/[0.08] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#A1A8B3]">
                      {t.contact.phoneLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono tabular-nums font-bold text-[#F8FAFC]">
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="hover:text-[#D4AF37] hover:underline"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Send
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#A1A8B3]">
                      {t.contact.telegramLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono">
                      <a
                        href={COMPANY_INFO.telegramHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#D4AF37] hover:text-[#E5C158] hover:underline"
                      >
                        <span>{COMPANY_INFO.telegramHandle}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#A1A8B3]">
                      {t.contact.officeLabel}
                    </dt>
                    <dd className="mt-0.5 text-[#F5F2EB]">
                      {t.brand.officeAddress}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#A1A8B3]">
                      {t.contact.emailLabel}
                    </dt>
                    <dd className="mt-0.5 font-mono text-[#F5F2EB]">
                      {COMPANY_INFO.email}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-xs font-medium text-[#A1A8B3]">
                      {t.contact.hoursLabel}
                    </dt>
                    <dd className="mt-0.5 text-[#F5F2EB]">{t.brand.hours}</dd>
                  </div>
                </div>
              </dl>
            </ScrollReveal>

            <ScrollReveal
              variant="fade-right"
              className="rounded-2xl border border-white/[0.1] bg-[#111214] p-7 sm:p-8 lg:col-span-7"
            >
              <div id="contact-form">
                <QuoteFormInner
                  key={formKey}
                  initialService={quotePreset?.serviceOption ?? ''}
                  initialSubject={quotePreset?.subject ?? ''}
                  initialMessage={quotePreset?.message ?? ''}
                  fullName={fullName}
                  phone={phone}
                  onChangeFullName={setFullName}
                  onChangePhone={setPhone}
                  onResetSharedFields={() => {
                    setFullName('');
                    setPhone('');
                  }}
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Section 8: Lower Trust & Emergency Callout Parallax Section Landing Directly Into Footer */}
      <section
        id="emergency"
        data-testid="emergency-parallax-section"
        className="relative overflow-hidden border-b border-white/[0.08] bg-[#0B0D10] py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          data-testid="emergency-parallax-bg"
          className="pointer-events-none absolute inset-0 select-none parallax-emergency-bg bg-cover bg-[center_65%] bg-fixed"
        />
        <div
          aria-hidden="true"
          data-testid="emergency-parallax-overlay"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0D10]/70 via-[#0B0D10]/25 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <ScrollReveal className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
                <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                <span>{emergencyCopy.eyebrow}</span>
              </p>
              <h2 className="mt-2.5 text-balance text-2xl font-bold tracking-tight text-[#F8FAFC] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-3xl lg:text-4xl">
                {emergencyCopy.headline}
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-[#F1F5F9] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)] sm:text-base">
                {emergencyCopy.subcopy}
              </p>
            </ScrollReveal>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#D4AF37] px-6 py-3 text-sm font-bold text-[#0B0D10] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.8)] transition-colors hover:bg-[#E5C158] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{emergencyCopy.callNowBtn}</span>
              </a>
              <button
                type="button"
                data-testid="emergency-dispatch-btn"
                onClick={onEmergencyDispatch}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#0B0D10]/85 px-6 py-3 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#D4AF37] hover:text-[#D4AF37] whitespace-nowrap"
              >
                <span>{emergencyCopy.dispatchBtn}</span>
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Brand & Contracting Footer */}
      <footer className="bg-[#070708] pt-14 pb-24 text-[#A1A8B3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            {/* Brand Summary */}
            <div className="md:col-span-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src={tiratLogoMark}
                  alt="ጥራት ፕላምቢንግ"
                  referrerPolicy="no-referrer"
                  className="h-9 w-auto object-contain mix-blend-lighten"
                />
                <span className="text-base font-bold text-[#F8FAFC]">
                  ጥራት ፕላምቢንግ
                </span>
              </div>
              <p className="mt-3.5 max-w-md text-xs leading-[1.75] text-[#A1A8B3]">
                {footerCopy.summary}
              </p>
            </div>

            {/* Contact & Hours */}
            <div className="md:col-span-3">
              <p className="text-xs font-bold tracking-wide text-[#F8FAFC] uppercase">
                {footerCopy.contactHeading}
              </p>
              <ul className="mt-3.5 space-y-2 text-xs">
                <li>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="font-mono tabular-nums font-semibold text-[#F59E0B] hover:underline"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </li>
                <li className="font-mono text-[#CBD5E1]">
                  {COMPANY_INFO.email}
                </li>
                <li>{t.brand.officeAddress}</li>
                <li>
                  <span className="text-[#CBD5E1]">{footerCopy.hoursLabel}:</span>{' '}
                  {t.brand.hours}
                </li>
              </ul>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-2">
              <p className="text-xs font-bold tracking-wide text-[#F8FAFC] uppercase">
                {footerCopy.navigationHeading}
              </p>
              <ul className="mt-3.5 space-y-2 text-xs">
                <li>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {navCopy.services}
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {navCopy.process}
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {navCopy.projects}
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="transition-colors hover:text-[#F59E0B]"
                  >
                    {navCopy.contact}
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Media Channels */}
            <div className="md:col-span-3">
              <FooterSocialSection />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-2.5 border-t border-white/[0.08] pt-6 text-xs text-[#A1A8B3] sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.copyright('2026', 'ጥራት ፕላምቢንግ', t.brand.city)}</p>
            <p data-testid="footer-developer-credit">
              {t.footer.builtByPrefix}{' '}
              <a
                href={t.footer.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F5F2EB] underline decoration-[#F59E0B]/45 underline-offset-4 transition-colors hover:text-[#F59E0B] hover:decoration-[#F59E0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                {t.footer.developerName}
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
