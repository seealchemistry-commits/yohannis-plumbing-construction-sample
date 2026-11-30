'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  Send,
  Wrench,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { COMPANY_INFO } from '@/lib/data/catalog';
import { LanguageProvider, useLanguage } from '@/lib/i18n/context';
import {
  formatClientMaintenanceSummary,
  formatTechnicianApplicationSummary,
  validateClientMaintenanceInput,
  validateTechnicianApplicationInput,
  type ClientMaintenanceFormInput,
  type TechnicianApplicationInput,
} from '@/lib/maintenance/forms';
import tiratLogoMark from '../public/assets/tirat-logo-mark.png';
import AnimatedSuccessCheck from './AnimatedSuccessCheck';
import FloatingWhatsAppButton from './FloatingWhatsAppButton';
import FooterSocialSection from './FooterSocialSection';
import SiteHeader from './SiteHeader';

type MaintenanceTab = 'client' | 'technician';

function MaintenancePageContent() {
  const { locale, t } = useLanguage();
  const copy = t.maintenancePage;
  const navCopy = t.contractor.nav;
  const footerCopy = t.contractor.footer;

  const [activeTab, setActiveTab] = useState<MaintenanceTab>('client');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Client Maintenance Request state
  const [facilityIdx, setFacilityIdx] = useState(0);
  const [engagementIdx, setEngagementIdx] = useState(0);
  const [location, setLocation] = useState('');
  const [contactName, setContactName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [clientErrors, setClientErrors] = useState<
    Partial<Record<keyof ClientMaintenanceFormInput, string>>
  >({});
  const [clientSubmitError, setClientSubmitError] = useState<string | null>(null);
  const [clientSubmitting, setClientSubmitting] = useState(false);
  const [clientRefId, setClientRefId] = useState<string | null>(null);

  // Technician Staffing Application state
  const [techName, setTechName] = useState('');
  const [experienceIdx, setExperienceIdx] = useState(1);
  const [techSpecialty, setTechSpecialty] = useState('');
  const [techPhone, setTechPhone] = useState('');
  const [techArea, setTechArea] = useState('');
  const [techErrors, setTechErrors] = useState<
    Partial<Record<keyof TechnicianApplicationInput, string>>
  >({});
  const [techSubmitError, setTechSubmitError] = useState<string | null>(null);
  const [techSubmitting, setTechSubmitting] = useState(false);
  const [techRefId, setTechRefId] = useState<string | null>(null);

  const currentClientInput: ClientMaintenanceFormInput = {
    facilityType: copy.clientForm.facilityTypes[facilityIdx] ?? copy.clientForm.facilityTypes[0],
    engagementType:
      copy.clientForm.engagementTypes[engagementIdx] ?? copy.clientForm.engagementTypes[0],
    location,
    contactName,
    phone: clientPhone,
    notes,
  };

  const currentTechInput: TechnicianApplicationInput = {
    fullName: techName,
    experience:
      copy.technicianForm.experienceOptions[experienceIdx] ??
      copy.technicianForm.experienceOptions[0],
    specialty: techSpecialty,
    phone: techPhone,
    area: techArea,
  };

  const handleClientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientSubmitError(null);
    setClientRefId(null);

    const validation = validateClientMaintenanceInput(currentClientInput, t);
    if (!validation.valid) {
      setClientErrors(validation.errors);
      return;
    }

    setClientErrors({});
    setClientSubmitting(true);
    const summary = formatClientMaintenanceSummary(currentClientInput);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: contactName.trim(),
          phone: clientPhone.trim(),
          serviceType: `${currentClientInput.facilityType} · ${currentClientInput.engagementType}`.slice(
            0,
            160
          ),
          subject: `Maintenance Request: ${currentClientInput.facilityType} (${currentClientInput.location.trim()})`.slice(
            0,
            200
          ),
          message: summary.slice(0, 3000),
          inquiryType: 'maintenance_client',
          maintenanceDetails: {
            facilityType: currentClientInput.facilityType,
            engagementType: currentClientInput.engagementType,
            location: currentClientInput.location.trim(),
            notes: currentClientInput.notes.trim(),
          },
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        contact?: { id: string };
        telegramDelivered?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.contact || data.telegramDelivered !== true) {
        if (data.fieldErrors) {
          setClientErrors({
            contactName: data.fieldErrors.fullName,
            phone: data.fieldErrors.phone,
          });
        }
        setClientSubmitError(data.error ?? t.contact.telegramDeliveryError);
        return;
      }

      setClientRefId(data.contact.id);
      setLocation('');
      setContactName('');
      setClientPhone('');
      setNotes('');
    } catch {
      setClientSubmitError(t.contact.networkError);
    } finally {
      setClientSubmitting(false);
    }
  };

  const handleTechSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTechSubmitError(null);
    setTechRefId(null);

    const validation = validateTechnicianApplicationInput(currentTechInput, t);
    if (!validation.valid) {
      setTechErrors(validation.errors);
      return;
    }

    setTechErrors({});
    setTechSubmitting(true);
    const summary = formatTechnicianApplicationSummary(currentTechInput);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: techName.trim(),
          phone: techPhone.trim(),
          serviceType: copy.technicianForm.title,
          subject: `Technician Staffing Application: ${currentTechInput.specialty.trim()}`.slice(
            0,
            200
          ),
          message: summary.slice(0, 3000),
          inquiryType: 'maintenance_technician',
          maintenanceDetails: {
            experience: currentTechInput.experience,
            specialty: currentTechInput.specialty.trim(),
            area: currentTechInput.area.trim(),
          },
          locale,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        contact?: { id: string };
        telegramDelivered?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.contact || data.telegramDelivered !== true) {
        if (data.fieldErrors) {
          setTechErrors({
            fullName: data.fieldErrors.fullName,
            phone: data.fieldErrors.phone,
          });
        }
        setTechSubmitError(data.error ?? t.contact.telegramDeliveryError);
        return;
      }

      setTechRefId(data.contact.id);
      setTechName('');
      setTechSpecialty('');
      setTechPhone('');
      setTechArea('');
    } catch {
      setTechSubmitError(t.contact.networkError);
    } finally {
      setTechSubmitting(false);
    }
  };

  const fieldClassName =
    'mt-2 min-h-[46px] w-full rounded-xl border border-white/[0.12] bg-[#0B0D11] px-3.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-all duration-150 hover:border-white/[0.22] focus:border-[#D4AF37] focus:bg-[#0D1016] focus:ring-2 focus:ring-[#D4AF37]/20 focus:shadow-[0_0_18px_rgba(212,175,55,0.12)] focus:outline-none';

  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F5F2EB]">
      <SiteHeader />

      <main>
        {/* Elevated Dark & Gold Hero Header */}
        <section className="relative overflow-hidden border-b border-[#D4AF37]/15 bg-[#090B0E] py-10 sm:py-12 lg:py-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.045)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_75%_85%_at_50%_35%,#000_45%,transparent_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(212,175,55,0.14),rgba(212,175,55,0.03)_45%,transparent_75%)]"
          />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#D4AF37]/90 transition-colors hover:text-[#F5D77F]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.backHomeLabel}</span>
            </Link>

            <div className="mt-6">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#D4AF37] uppercase">
                {copy.eyebrow}
              </p>

              <div className="mt-2.5 flex items-stretch gap-3.5 sm:gap-4">
                <span
                  aria-hidden="true"
                  className="w-1 shrink-0 rounded-full bg-gradient-to-b from-[#F5D77F] via-[#D4AF37] to-[#8C6D1F] shadow-[0_0_14px_rgba(212,175,55,0.45)]"
                />
                <h1 className="text-balance text-2xl font-bold leading-[1.2] tracking-tight text-[#F8FAFC] sm:text-4xl">
                  {copy.headline}
                </h1>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-[1.75] text-[#CBD5E1] sm:text-[15px]">
                {copy.subcopy}
              </p>
            </div>
          </div>
        </section>

        {/* Two-Tab Segmented Control & Elevated Form Card */}
        <section className="relative border-b border-white/[0.08] bg-[#0B0D10] py-10 sm:py-12 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_55%_100%_at_50%_0%,rgba(212,175,55,0.06),transparent_75%)]"
          />

          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Refined Segmented Pill Control */}
            <div
              role="tablist"
              aria-label={copy.eyebrow}
              className="grid grid-cols-1 gap-2 rounded-2xl border border-[#D4AF37]/20 bg-[#11141A]/95 p-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] sm:grid-cols-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'client'}
                data-testid="tab-client-maintenance"
                onClick={() => setActiveTab('client')}
                className={`flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  activeTab === 'client'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C89F2B] text-[#0B0D10] shadow-[0_6px_20px_rgba(212,175,55,0.28)]'
                    : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                }`}
              >
                <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.tabClientLabel}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'technician'}
                data-testid="tab-technician-apply"
                onClick={() => setActiveTab('technician')}
                className={`flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 sm:text-sm ${
                  activeTab === 'technician'
                    ? 'bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C89F2B] text-[#0B0D10] shadow-[0_6px_20px_rgba(212,175,55,0.28)]'
                    : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-[#F8FAFC]'
                }`}
              >
                <Wrench className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.tabTechnicianLabel}</span>
              </button>
            </div>

            {/* Active Tab Form Card */}
            <div
              role="tabpanel"
              className="relative mt-6 overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#11141A] p-6 shadow-[0_24px_64px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(212,175,55,0.18)] sm:p-8 lg:p-9"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent"
              />

              {activeTab === 'client' ? (
                <form
                  onSubmit={handleClientSubmit}
                  noValidate
                  aria-label={copy.clientForm.title}
                  data-testid="client-maintenance-form"
                  className="space-y-5"
                >
                  {clientSubmitError && (
                    <p
                      role="alert"
                      data-testid="client-maintenance-error"
                      className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200"
                    >
                      {clientSubmitError}
                    </p>
                  )}

                  <AnimatePresence mode="wait">
                    {clientRefId && (
                      <motion.div
                        key={clientRefId}
                        role="status"
                        data-testid="client-maintenance-success"
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#0B0D10] p-4 text-xs text-[#F5F2EB] shadow-[0_14px_32px_-16px_rgba(212,175,55,0.4)] ring-1 ring-inset ring-[#D4AF37]/20"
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
                        <div className="relative flex items-center gap-3.5">
                          <AnimatedSuccessCheck
                            key={`client-check-${clientRefId}`}
                            variant="gold"
                            size="md"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-[#F8FAFC]">
                              {copy.clientForm.successTitle} ·{' '}
                              <span className="font-mono text-[#F5D77F]">
                                {copy.clientForm.refPrefix}: {clientRefId}
                              </span>
                            </p>
                            <p className="mt-1 text-[#CBD5E1]">
                              {copy.clientForm.successBody}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-facility-type"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.clientForm.facilityTypeLabel}
                      </label>
                      <select
                        id="client-facility-type"
                        value={facilityIdx}
                        onChange={(e) => setFacilityIdx(Number(e.target.value))}
                        className={fieldClassName}
                      >
                        {copy.clientForm.facilityTypes.map((label, idx) => (
                          <option key={label} value={idx}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="client-engagement-type"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.clientForm.engagementTypeLabel}
                      </label>
                      <select
                        id="client-engagement-type"
                        value={engagementIdx}
                        onChange={(e) => setEngagementIdx(Number(e.target.value))}
                        className={fieldClassName}
                      >
                        {copy.clientForm.engagementTypes.map((label, idx) => (
                          <option key={label} value={idx}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="client-contact-name"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.clientForm.contactNameLabel}
                      </label>
                      <input
                        id="client-contact-name"
                        type="text"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder={copy.clientForm.contactNamePlaceholder}
                        className={fieldClassName}
                      />
                      {clientErrors.contactName && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {clientErrors.contactName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.clientForm.phoneLabel}
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder={copy.clientForm.phonePlaceholder}
                        className={`${fieldClassName} font-mono`}
                      />
                      {clientErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {clientErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="client-location"
                      className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                    >
                      {copy.clientForm.locationLabel}
                    </label>
                    <input
                      id="client-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={copy.clientForm.locationPlaceholder}
                      className={fieldClassName}
                    />
                    {clientErrors.location && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {clientErrors.location}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="client-notes"
                      className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                    >
                      {copy.clientForm.notesLabel}
                    </label>
                    <textarea
                      id="client-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={copy.clientForm.notesPlaceholder}
                      className="mt-2 w-full rounded-xl border border-white/[0.12] bg-[#0B0D11] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] transition-all duration-150 hover:border-white/[0.22] focus:border-[#D4AF37] focus:bg-[#0D1016] focus:ring-2 focus:ring-[#D4AF37]/20 focus:shadow-[0_0_18px_rgba(212,175,55,0.12)] focus:outline-none"
                    />
                  </div>

                  <div className="border-t border-white/[0.08] pt-5">
                    <button
                      type="submit"
                      disabled={clientSubmitting}
                      data-testid="client-maintenance-submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C89F2B] px-6 py-2.5 text-sm font-bold text-[#0B0D10] shadow-[0_8px_24px_rgba(212,175,55,0.24)] transition-all hover:brightness-105 hover:shadow-[0_10px_28px_rgba(212,175,55,0.36)] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {clientSubmitting
                          ? copy.clientForm.submittingBtn
                          : copy.clientForm.submitBtn}
                      </span>
                    </button>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={handleTechSubmit}
                  noValidate
                  aria-label={copy.technicianForm.title}
                  data-testid="technician-apply-form"
                  className="space-y-5"
                >
                  {techSubmitError && (
                    <p
                      role="alert"
                      data-testid="technician-apply-error"
                      className="rounded-xl border border-red-500/40 bg-red-950/40 px-4 py-3 text-xs text-red-200"
                    >
                      {techSubmitError}
                    </p>
                  )}

                  <AnimatePresence mode="wait">
                    {techRefId && (
                      <motion.div
                        key={techRefId}
                        role="status"
                        data-testid="technician-apply-success"
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="relative overflow-hidden rounded-xl border border-[#D4AF37]/55 bg-[#0B0D10] p-4 text-xs text-[#F5F2EB] shadow-[0_14px_32px_-16px_rgba(212,175,55,0.4)] ring-1 ring-inset ring-[#D4AF37]/20"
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
                        <div className="relative flex items-center gap-3.5">
                          <AnimatedSuccessCheck
                            key={`tech-check-${techRefId}`}
                            variant="gold"
                            size="md"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-[#F8FAFC]">
                              {copy.technicianForm.successTitle} ·{' '}
                              <span className="font-mono text-[#F5D77F]">
                                {copy.technicianForm.refPrefix}: {techRefId}
                              </span>
                            </p>
                            <p className="mt-1 text-[#CBD5E1]">
                              {copy.technicianForm.successBody}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tech-full-name"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.technicianForm.fullNameLabel}
                      </label>
                      <input
                        id="tech-full-name"
                        type="text"
                        value={techName}
                        onChange={(e) => setTechName(e.target.value)}
                        placeholder={copy.technicianForm.fullNamePlaceholder}
                        className={fieldClassName}
                      />
                      {techErrors.fullName && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {techErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="tech-phone"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.technicianForm.phoneLabel}
                      </label>
                      <input
                        id="tech-phone"
                        type="tel"
                        value={techPhone}
                        onChange={(e) => setTechPhone(e.target.value)}
                        placeholder={copy.technicianForm.phonePlaceholder}
                        className={`${fieldClassName} font-mono`}
                      />
                      {techErrors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {techErrors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="tech-experience"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.technicianForm.experienceLabel}
                      </label>
                      <select
                        id="tech-experience"
                        value={experienceIdx}
                        onChange={(e) => setExperienceIdx(Number(e.target.value))}
                        className={fieldClassName}
                      >
                        {copy.technicianForm.experienceOptions.map((label, idx) => (
                          <option key={label} value={idx}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="tech-specialty"
                        className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                      >
                        {copy.technicianForm.specialtyLabel}
                      </label>
                      <input
                        id="tech-specialty"
                        type="text"
                        value={techSpecialty}
                        onChange={(e) => setTechSpecialty(e.target.value)}
                        placeholder={copy.technicianForm.specialtyPlaceholder}
                        className={fieldClassName}
                      />
                      {techErrors.specialty && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {techErrors.specialty}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="tech-area"
                      className="block text-xs font-semibold tracking-[0.02em] text-[#E2E8F0]"
                    >
                      {copy.technicianForm.areaLabel}
                    </label>
                    <input
                      id="tech-area"
                      type="text"
                      value={techArea}
                      onChange={(e) => setTechArea(e.target.value)}
                      placeholder={copy.technicianForm.areaPlaceholder}
                      className={fieldClassName}
                    />
                  </div>

                  <div className="border-t border-white/[0.08] pt-5">
                    <button
                      type="submit"
                      disabled={techSubmitting}
                      data-testid="technician-apply-submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C89F2B] px-6 py-2.5 text-sm font-bold text-[#0B0D10] shadow-[0_8px_24px_rgba(212,175,55,0.24)] transition-all hover:brightness-105 hover:shadow-[0_10px_28px_rgba(212,175,55,0.36)] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {techSubmitting
                          ? copy.technicianForm.submittingBtn
                          : copy.technicianForm.submitBtn}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Brand & Contracting Footer */}
      <footer className="bg-[#070708] pt-14 pb-24 text-[#A1A8B3]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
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

            <div className="md:col-span-2">
              <p className="text-xs font-bold tracking-wide text-[#F8FAFC] uppercase">
                {footerCopy.navigationHeading}
              </p>
              <ul className="mt-3.5 space-y-2 text-xs">
                <li>
                  <Link href="/#services" className="transition-colors hover:text-[#F59E0B]">
                    {navCopy.services}
                  </Link>
                </li>
                <li>
                  <Link href="/#process" className="transition-colors hover:text-[#F59E0B]">
                    {navCopy.process}
                  </Link>
                </li>
                <li>
                  <Link href="/#projects" className="transition-colors hover:text-[#F59E0B]">
                    {navCopy.projects}
                  </Link>
                </li>
                <li>
                  <Link href="/maintenance" className="text-[#F59E0B] hover:underline">
                    {navCopy.maintenance}
                  </Link>
                </li>
                <li>
                  <Link href="/#contact" className="transition-colors hover:text-[#F59E0B]">
                    {navCopy.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <FooterSocialSection />
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.08] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
            <p>{t.footer.copyright('2019', 'ጥራት ፕላምቢንግ', t.brand.city)}</p>
            <p>
              {t.footer.builtByPrefix}{' '}
              <a
                href={t.footer.developerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F8FAFC] transition-colors hover:text-[#F59E0B]"
              >
                {t.footer.developerName}
              </a>
            </p>
          </div>
        </div>
      </footer>

      <FloatingWhatsAppButton />
    </div>
  );
}

export default function MaintenancePageClient() {
  return (
    <LanguageProvider>
      <MaintenancePageContent />
    </LanguageProvider>
  );
}
