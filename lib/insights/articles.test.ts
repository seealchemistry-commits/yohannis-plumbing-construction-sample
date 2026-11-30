import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { BLOG_ARTICLES } from '../data/catalog';
import {
  buildPlumbingInsightsJsonLd,
  filterInsightsByTopic,
  getArticleTopic,
} from './articles';

describe('Expert Plumbing Insights filtering and SEO structured data', () => {
  it('filters articles accurately by water system maintenance topic', () => {
    assert.equal(filterInsightsByTopic(BLOG_ARTICLES, 'all').length, 3);

    const leakGuides = filterInsightsByTopic(BLOG_ARTICLES, 'leaks');
    assert.equal(leakGuides.length, 1);
    assert.equal(leakGuides[0]?.id, 'BLG-02');
    assert.equal(getArticleTopic('BLG-02'), 'leaks');

    const pumpGuides = filterInsightsByTopic(BLOG_ARTICLES, 'pumps');
    assert.equal(pumpGuides.length, 1);
    assert.equal(pumpGuides[0]?.id, 'BLG-03');

    const materialGuides = filterInsightsByTopic(BLOG_ARTICLES, 'materials');
    assert.equal(materialGuides.length, 1);
    assert.equal(materialGuides[0]?.id, 'BLG-01');
  });

  it('generates valid Schema.org ItemList and TechArticle JSON-LD for SEO', () => {
    const jsonLd = buildPlumbingInsightsJsonLd('en') as {
      '@context': string;
      '@type': string;
      name: string;
      itemListElement: Array<{
        '@type': string;
        position: number;
        item: {
          '@type': string;
          headline: string;
          inLanguage: string;
          publisher: { name: string };
        };
      }>;
    };

    assert.equal(jsonLd['@context'], 'https://schema.org');
    assert.equal(jsonLd['@type'], 'ItemList');
    assert.ok(jsonLd.name.length > 0);
    assert.equal(jsonLd.itemListElement.length, 3);
    assert.equal(jsonLd.itemListElement[0]?.item['@type'], 'TechArticle');
    assert.equal(jsonLd.itemListElement[0]?.item.inLanguage, 'en');
    assert.equal(jsonLd.itemListElement[0]?.item.publisher.name, 'Tirat Plumbing');
  });
});
