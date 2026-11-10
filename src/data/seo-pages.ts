import {
  CATEGORY_KEYS,
  type CategoryKey,
  type GuideLink,
  type GuidePageData
} from './guide-config';
import { winterPages } from './pages-winter';
import { diningPages } from './pages-dining';
import { transitPages } from './pages-transit';
import { nearbyPages } from './pages-nearby';
import { extrasPages } from './pages-extras';

export const allPages: GuidePageData[] = [
  ...winterPages,
  ...diningPages,
  ...transitPages,
  ...nearbyPages,
  ...extrasPages
];

export function pageHref(page: GuidePageData): string {
  return page.category === 'nearby' ? `/nearby/${page.slug}/` : `/${page.slug}/`;
}

export function getPage(slug: string): GuidePageData | undefined {
  return allPages.find((page) => page.slug === slug);
}

export function requirePage(slug: string): GuidePageData {
  const page = getPage(slug);
  if (!page) throw new Error(`Missing guide page data for slug: ${slug}`);
  return page;
}

export function categoryLinks(category: CategoryKey, excludeSlug?: string): GuideLink[] {
  return allPages
    .filter((page) => page.category === category && page.slug !== excludeSlug)
    .map((page) => ({ href: pageHref(page), label: page.h1 }));
}

export function allLinksByCategory(): { key: CategoryKey; links: GuideLink[] }[] {
  return CATEGORY_KEYS.map((key) => ({ key, links: categoryLinks(key) }));
}
