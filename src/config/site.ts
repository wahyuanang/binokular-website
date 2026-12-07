import {SITE_NAME} from '@/lib/constants';

export const siteConfig = {
  name: SITE_NAME,
  /** Public URL of the site, used for canonical links, hreflang, sitemap and Open Graph. Set NEXT_PUBLIC_SITE_URL in production. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/$/, ''),
  navigation: ['home', 'about', 'contact'] as const,
};
