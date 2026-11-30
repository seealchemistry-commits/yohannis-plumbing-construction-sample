import type { BlogArticle } from '@/lib/commerce/types';
import { BLOG_ARTICLES, COMPANY_INFO } from '@/lib/data/catalog';
import { getTranslations, type Locale } from '@/lib/i18n';

export type InsightTopicKey = 'all' | 'materials' | 'leaks' | 'pumps';

const ARTICLE_TOPIC_MAP: Record<string, Exclude<InsightTopicKey, 'all'>> = {
  'BLG-01': 'materials',
  'BLG-02': 'leaks',
  'BLG-03': 'pumps',
};

export function getArticleTopic(articleId: string): Exclude<InsightTopicKey, 'all'> {
  return ARTICLE_TOPIC_MAP[articleId] ?? 'materials';
}

export function filterInsightsByTopic(
  articles: readonly BlogArticle[],
  topic: InsightTopicKey
): BlogArticle[] {
  if (topic === 'all') {
    return [...articles];
  }
  return articles.filter((article) => getArticleTopic(article.id) === topic);
}

export function buildPlumbingInsightsJsonLd(locale: Locale = 'en'): Record<string, unknown> {
  const dict = getTranslations(locale);

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: dict.insights.heading,
    description: dict.insights.description,
    itemListElement: BLOG_ARTICLES.map((article, index) => {
      const localized = dict.blog.articles[article.id as keyof typeof dict.blog.articles];
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'TechArticle',
          headline: localized?.title ?? article.titleAm,
          description: localized?.excerpt ?? article.excerptAm,
          articleSection: localized?.category ?? article.categoryAm,
          inLanguage: locale,
          author: {
            '@type': 'Person',
            name: localized?.author ?? article.authorAm,
          },
          publisher: {
            '@type': 'Organization',
            name: dict.brand.name,
            telephone: COMPANY_INFO.phoneDisplay,
            email: COMPANY_INFO.email,
          },
          articleBody: (localized?.paragraphs ?? article.paragraphsAm).join('\n\n'),
        },
      };
    }),
  };
}
