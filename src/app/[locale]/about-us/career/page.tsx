import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {CareerPage as CareerListingPage} from '@/features/careers/career-page';
import {getCareerContent} from '@/data/careers';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/about-us/career'>): Promise<Metadata> {
  const {locale} = await params;
  const content = getCareerContent(locale);
  return buildMetadata({locale, path: '/about-us/career', title: content.metaTitle, description: content.metaDescription});
}

export default async function CareerPage({params}: PageProps<'/[locale]/about-us/career'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <CareerListingPage locale={locale} />;
}
