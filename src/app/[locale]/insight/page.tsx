import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {InsightListingPage} from '@/features/insights/insight-listing-page';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/insight'>): Promise<Metadata> {
  const {locale} = await params;
  return buildMetadata({locale, path: '/insight', title: locale === 'id' ? 'Insight & Analisis | Binokular' : 'Insight & Analysis | Binokular', description: locale === 'id' ? 'Analisis berbasis data tentang isu, brand, dan percakapan publik di Indonesia.' : 'Data-driven analysis on the issues, brands, and public conversations shaping Indonesia.'});
}

export default async function InsightPage({params}: PageProps<'/[locale]/insight'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <InsightListingPage locale={locale} />;
}
