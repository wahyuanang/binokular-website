import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {siteConfig} from '@/config/site';
import {careerRoles} from '@/data/careers';
import {featuredInsightSlug, insightArticle} from '@/data/insights';
import {productSlugs} from '@/data/products';
import {solutionSlugs} from '@/data/solutions';
import {languageAlternates, localizedPath} from '@/lib/seo';

/** Every public route without the locale prefix. Add new pages here. */
function getRoutes(): string[] {
  return [
    '',
    '/solutions',
    ...solutionSlugs.map((slug) => `/solutions/${slug}`),
    ...productSlugs.map((slug) => `/product/${slug}`),
    '/insight',
    `/insight/${insightArticle.year}/${insightArticle.month}/${insightArticle.day}/${featuredInsightSlug}`,
    '/about-us',
    '/about-us/client',
    '/about-us/career',
    ...careerRoles.map(({slug}) => `/about-us/career/${slug}`),
    '/trial-submission',
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const absolute = (path: string) => `${siteConfig.url}${path}`;

  return getRoutes().flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absolute(localizedPath(locale, path)),
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, absolute(href)]),
        ),
      },
    })),
  );
}
