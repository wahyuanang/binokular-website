import type {Metadata} from 'next';
import {routing} from '@/i18n/routing';
import {siteConfig} from '@/config/site';

const ogLocales: Record<string, string> = {en: 'en_US', id: 'id_ID'};

/** `/en/product/socindex` style path for a locale. `path` must start with `/` or be empty for home. */
export function localizedPath(locale: string, path = ''): string {
  return `/${locale}${path === '/' ? '' : path}`;
}

/** hreflang map for every supported locale plus x-default. */
export function languageAlternates(path = ''): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) languages[locale] = localizedPath(locale, path);
  languages['x-default'] = localizedPath(routing.defaultLocale, path);
  return languages;
}

type BuildMetadataInput = {
  locale: string;
  /** Route path without the locale, e.g. `/product/socindex`. Empty for home. */
  path?: string;
  title: string;
  description?: string;
};

/** Standard page metadata: title, description, canonical, hreflang and Open Graph. */
export function buildMetadata({locale, path = '', title, description}: BuildMetadataInput): Metadata {
  const url = localizedPath(locale, path);
  return {
    title,
    description,
    alternates: {canonical: url, languages: languageAlternates(path)},
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: ogLocales[locale] ?? locale,
      type: 'website',
    },
  };
}
