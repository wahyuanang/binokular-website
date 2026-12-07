import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {AboutPage} from '@/features/about/about-page';
import {getAboutContent} from '@/data/about';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/about-us'>): Promise<Metadata> {
  const {locale} = await params;
  const content = getAboutContent(locale);
  return buildMetadata({locale, path: '/about-us', title: content.metaTitle, description: content.metaDescription});
}

export default async function AboutUsPage({params}: PageProps<'/[locale]/about-us'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <AboutPage locale={locale} />;
}
