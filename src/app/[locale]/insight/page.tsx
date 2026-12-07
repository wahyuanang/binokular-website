import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {InsightListingPage} from '@/features/insights/insight-listing-page';
import {getInsightListingContent} from '@/data/insights';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/insight'>): Promise<Metadata> {
  const {locale} = await params;
  const {meta} = getInsightListingContent(locale);
  return buildMetadata({locale, path: '/insight', title: meta.title, description: meta.description});
}

export default async function InsightPage({params}: PageProps<'/[locale]/insight'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <InsightListingPage locale={locale} />;
}
