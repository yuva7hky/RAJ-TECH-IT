import { DOMAINS_GUIDES } from './guides/domainsGuides';
import { HOSTING_GUIDES } from './guides/hostingGuides';
import { SEO_ADSENSE_GUIDES } from './guides/seoAdsenseGuides';
import { FREELANCING_GUIDES } from './guides/freelancingGuides';
import type { GuideArticle, GuideCategory } from './guides/types';

export type { GuideArticle, GuideCategory, GuideCodeBlock, GuideSection } from './guides/types';

export const GUIDE_CATEGORIES: Array<'All' | GuideCategory> = [
  'All',
  'Domains & DNS',
  'Hosting & Deployment',
  'SEO & AdSense',
  'Freelancing',
];

export const GUIDES_DATA: GuideArticle[] = [
  ...DOMAINS_GUIDES,
  ...HOSTING_GUIDES,
  ...SEO_ADSENSE_GUIDES,
  ...FREELANCING_GUIDES,
].sort((a, b) => a.order - b.order);

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES_DATA.find((guide) => guide.slug === slug);
}

export function getAdjacentGuides(slug: string): {
  previous: GuideArticle | null;
  next: GuideArticle | null;
} {
  const index = GUIDES_DATA.findIndex((g) => g.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: index > 0 ? GUIDES_DATA[index - 1] : null,
    next: index < GUIDES_DATA.length - 1 ? GUIDES_DATA[index + 1] : null,
  };
}
