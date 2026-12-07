import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {PageScaffold} from '@/components/layout/page-scaffold';
import {placeholderPages} from '@/data/placeholder-pages';
import {buildMetadata} from '@/lib/seo';

const page = placeholderPages.about;

export async function generateMetadata({params}: PageProps<'/[locale]/about-us'>): Promise<Metadata> {
  const {locale} = await params;
  return buildMetadata({locale, path: '/about-us', title: page.metaTitle});
}

export default async function AboutUsPage({params}: PageProps<'/[locale]/about-us'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <PageScaffold eyebrow={page.eyebrow} title={page.title} description={page.description} />;
}
