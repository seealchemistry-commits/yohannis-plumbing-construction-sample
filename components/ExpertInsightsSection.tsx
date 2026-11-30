'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Droplets,
  Gauge,
  ShieldCheck,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import type { BlogArticle } from '@/lib/commerce/types';
import { BLOG_ARTICLES } from '@/lib/data/catalog';
import { MEDIA_ASSETS } from '@/lib/data/media';
import { useLanguage } from '@/lib/i18n/context';
import {
  filterInsightsByTopic,
  type InsightTopicKey,
} from '@/lib/insights/articles';
import ScrollReveal from './ScrollReveal';

interface ExpertInsightsSectionProps {
  onRequestInspection?: (topicTitle: string) => void;
}

const TIP_ICONS = [Droplets, Gauge, ShieldCheck, Wrench] as const;

export default function ExpertInsightsSection({
  onRequestInspection,
}: ExpertInsightsSectionProps) {
  const { t } = useLanguage();
  const [selectedTopic, setSelectedTopic] = useState<InsightTopicKey>('all');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  const visibleArticles = filterInsightsByTopic(BLOG_ARTICLES, selectedTopic);

  useEffect(() => {
    if (!activeArticle) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveArticle(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeArticle]);

  const filterOptions: Array<{ key: InsightTopicKey; label: string }> = [
    { key: 'all', label: t.insights.filters.all },
    { key: 'materials', label: t.insights.filters.materials },
    { key: 'leaks', label: t.insights.filters.leaks },
    { key: 'pumps', label: t.insights.filters.pumps },
  ];

  const activeArticleCopy = activeArticle
    ? t.blog.articles[activeArticle.id as keyof typeof t.blog.articles]
    : null;

  return (
    <section
      id="insights"
      data-testid="expert-insights-section"
      aria-labelledby="insights-heading"
      className="overflow-x-clip border-b border-white/[0.08] bg-[#0A0A0B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Topic Filter Tabs */}
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.insights.eyebrow}</span>
            </p>
            <h2
              id="insights-heading"
              className="mt-3 text-balance text-2xl font-bold leading-snug tracking-tight text-[#F8FAFC] sm:text-3xl lg:text-4xl"
            >
              {t.insights.heading}
            </h2>
            <p className="mt-3.5 text-sm leading-[1.75] text-[#A1A8B3] sm:text-base">
              {t.insights.description}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.insights.filterAriaLabel}
            className="flex flex-wrap items-center gap-2 self-start lg:self-end"
          >
            {filterOptions.map((option) => {
              const isSelected = selectedTopic === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`insights-filter-${option.key}`}
                  onClick={() => setSelectedTopic(option.key)}
                  className={`min-h-[38px] rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B0D10]'
                      : 'border-white/[0.1] bg-[#111214] text-[#A1A8B3] hover:border-[#D4AF37]/50 hover:text-[#F8FAFC]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Featured Technical Articles Grid */}
        <div
          data-testid="insights-articles-grid"
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {visibleArticles.map((article, index) => {
            const localized =
              t.blog.articles[article.id as keyof typeof t.blog.articles];
            const title = localized?.title ?? article.titleAm;
            const category = localized?.category ?? article.categoryAm;
            const publishedDate =
              localized?.publishedDate ?? article.publishedDateAm;
            const readTime = localized?.readTime ?? article.readTimeAm;
            const excerpt = localized?.excerpt ?? article.excerptAm;
            const author = localized?.author ?? article.authorAm;

            return (
              <ScrollReveal
                key={article.id}
                delay={index * 0.06}
                className="h-full"
              >
                <article
                  data-testid={`insight-card-${article.id}`}
                  className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111214] transition-colors duration-150 hover:border-[#D4AF37]/50"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0D10]">
                      <Image
                        src={MEDIA_ASSETS[article.imageKey]}
                        alt={title}
                        fill
                        referrerPolicy="no-referrer"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#111214]/80 to-transparent"
                      />
                      <span className="absolute left-3.5 bottom-3 rounded-md border border-[#D4AF37]/40 bg-[#0B0D10]/90 px-2.5 py-1 text-[11px] font-semibold text-[#D4AF37]">
                        {category}
                      </span>
                    </div>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#A1A8B3]">
                        <time>{publishedDate}</time>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                          <span>{readTime}</span>
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-bold leading-snug text-[#F8FAFC] sm:text-lg">
                        {title}
                      </h3>
                      <p className="mt-2.5 text-xs leading-[1.75] text-[#A1A8B3] sm:text-sm">
                        {excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-white/[0.08] px-6 py-4">
                    <span className="inline-flex min-w-0 items-center gap-1.5 text-[11px] text-[#A1A8B3]">
                      <UserCheck
                        className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span className="truncate">{author}</span>
                    </span>

                    <button
                      type="button"
                      data-testid={`insight-read-btn-${article.id}`}
                      onClick={() => setActiveArticle(article)}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 text-xs font-bold text-[#F59E0B] transition-colors hover:text-[#FBBF24] whitespace-nowrap"
                    >
                      <span>{t.blog.readMoreBtn}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Preventive Water System Maintenance Tips Strip */}
        <ScrollReveal
          delay={0.08}
          className="mt-12 rounded-2xl border border-[#D4AF37]/25 bg-[#111214] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.08em] text-[#D4AF37] uppercase">
                {t.insights.checklistEyebrow}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[#F8FAFC] sm:text-xl">
                {t.insights.checklistHeading}
              </h3>
            </div>

            {onRequestInspection && (
              <button
                type="button"
                data-testid="insights-inspect-cta"
                onClick={() => onRequestInspection(t.insights.eyebrow)}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-xl border border-[#D4AF37]/45 bg-[#16181D] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0D10] sm:self-end whitespace-nowrap"
              >
                <span>{t.insights.consultCtaBtn}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            data-testid="maintenance-tips-grid"
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {t.insights.checklistItems.map((item, idx) => {
              const Icon = TIP_ICONS[idx % TIP_ICONS.length];
              return (
                <div
                  key={item.id}
                  data-testid={`maintenance-tip-${item.id}`}
                  className="rounded-xl border border-white/[0.08] bg-[#0B0D10] p-4 transition-colors hover:border-[#D4AF37]/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#111214] text-[#D4AF37]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-[#16181D] px-2 py-0.5 text-[11px] font-semibold text-[#F59E0B]">
                      {item.frequency}
                    </span>
                  </div>
                  <h4 className="mt-3.5 text-sm font-bold leading-snug text-[#F8FAFC]">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-[1.7] text-[#A1A8B3]">
                    {item.tip}
                  </p>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Full Article Reader Modal */}
      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0D10]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeArticleCopy?.title ?? activeArticle.titleAm}
          data-testid="insight-article-modal"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setActiveArticle(null);
            }
          }}
        >
          <div className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D4AF37]/35 bg-[#111214] shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#111214] px-6 py-4">
              <span className="text-xs font-semibold text-[#D4AF37]">
                {activeArticleCopy?.category ?? activeArticle.categoryAm} ·{' '}
                {activeArticleCopy?.readTime ?? activeArticle.readTimeAm}
              </span>
              <button
                type="button"
                data-testid="insight-modal-close"
                onClick={() => setActiveArticle(null)}
                aria-label={t.blog.closeArticleAriaLabel}
                className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-xl border border-white/[0.1] bg-[#16181D] text-[#A1A8B3] hover:border-[#D4AF37]/60 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold leading-snug text-[#F8FAFC]">
                {activeArticleCopy?.title ?? activeArticle.titleAm}
              </h3>
              <p className="mt-2 text-xs text-[#A1A8B3]">
                {activeArticleCopy?.author ?? activeArticle.authorAm} ·{' '}
                {activeArticleCopy?.publishedDate ?? activeArticle.publishedDateAm}
              </p>

              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D10]">
                <Image
                  src={MEDIA_ASSETS[activeArticle.imageKey]}
                  alt={activeArticleCopy?.title ?? activeArticle.titleAm}
                  fill
                  referrerPolicy="no-referrer"
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              <div className="mt-6 space-y-4 text-sm leading-[1.85] text-[#F5F2EB]/90">
                {(
                  activeArticleCopy?.paragraphs ?? activeArticle.paragraphsAm
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {onRequestInspection && (
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <span className="text-xs text-[#A1A8B3]">
                    {t.blog.sectionCtaTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const title =
                        activeArticleCopy?.title ?? activeArticle.titleAm;
                      setActiveArticle(null);
                      onRequestInspection(title);
                    }}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#0A0A0B] transition-colors hover:bg-[#D97706]"
                  >
                    <span>{t.insights.consultCtaBtn}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
