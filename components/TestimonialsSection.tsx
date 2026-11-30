'use client';

import { MapPin, Quote } from 'lucide-react';
import { useLanguage } from '@/lib/i18n/context';
import ScrollReveal from './ScrollReveal';

export default function TestimonialsSection() {
  const { t } = useLanguage();
  const copy = t.contractor.testimonials;

  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="border-b border-white/[0.08] bg-[#0B0D10] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
            {copy.eyebrow}
          </p>
          <h2 className="mt-2.5 text-balance text-2xl font-bold leading-snug tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl">
            {copy.headline}
          </h2>
          <p className="mt-3 text-sm leading-[1.75] text-[#A1A8B3] sm:text-base">
            {copy.subcopy}
          </p>
        </ScrollReveal>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-2">
          {copy.items.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 0.05} className="h-full">
              <article
                data-testid={`testimonial-card-${item.id}`}
                className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111214] p-6 sm:p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/40 hover:shadow-[0_14px_32px_-16px_rgba(212,175,55,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]"
                      aria-hidden="true"
                    >
                      <Quote className="h-4 w-4" />
                    </span>
                    <span className="inline-flex items-center rounded-md border border-[#F59E0B]/25 bg-[#F59E0B]/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#F59E0B]">
                      {item.projectType}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-sm leading-[1.75] text-[#F5F2EB] sm:text-[15px]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 border-t border-white/[0.08] pt-4">
                  <p className="text-sm font-bold text-[#F8FAFC]">
                    {item.clientRole}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A1A8B3]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{item.location}</span>
                  </p>
                </footer>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
