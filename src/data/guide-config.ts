export type CategoryKey = 'winter' | 'dining' | 'transit' | 'nearby' | 'extras';

export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
  links?: GuideLink[];
  stops?: { name: string; detail: string; links: GuideLink[] }[];
}

export interface GuideLink {
  href: string;
  label: string;
}

export interface GuidePageData {
  slug: string;
  category: CategoryKey;
  title: string;
  description: string;
  h1: string;
  kicker: string;
  intro: string;
  sections: GuideSection[];
  facts?: [string, string][];
  faqs: [string, string][];
  related: GuideLink[];
  sources?: GuideLink[];
  heroImage?: string;
  imageCaption?: string;
  schema?: 'TouristAttraction' | 'Article' | 'WebPage';
  mapsQuery?: string;
  checked?: string;
}

export const CATEGORY_KEYS: CategoryKey[] = ['winter', 'dining', 'transit', 'nearby', 'extras'];

export const CATEGORY_META: Record<
  CategoryKey,
  { label: string; hub: string; hubLabel: string; blurb: string }
> = {
  winter: {
    label: 'Ice rink & winter',
    hub: '/the-rink/',
    hubLabel: 'The Rink',
    blurb: 'The 2026/27 skating season, opening dates, hours, tickets and holiday activities.'
  },
  dining: {
    label: 'Dining & coffee',
    hub: '/dining/',
    hubLabel: 'Dining',
    blurb: 'Restaurants, coffee, seasonal food service and where to eat near the square.'
  },
  transit: {
    label: 'Getting here',
    hub: '/parking/',
    hubLabel: 'Parking & transit',
    blurb: 'Parking, transit, maps, accessibility and the best time to visit.'
  },
  nearby: {
    label: 'Nearby attractions',
    hub: '/directory/',
    hubLabel: 'Park directory',
    blurb: 'Downtown Detroit landmarks that can be combined into a walking route.'
  },
  extras: {
    label: 'Itineraries & stories',
    hub: '/directory/',
    hubLabel: 'Park directory',
    blurb: 'Walking routes, park history, photography, summer and places to stay.'
  }
};
