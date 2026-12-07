import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {SolutionsOverview} from '@/features/solutions/solutions-overview';
import {getSolutionsOverview} from '@/data/solutions';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/solutions'>): Promise<Metadata> {
  const {locale} = await params;
  const content = getSolutionsOverview(locale);
  return buildMetadata({locale, path: '/solutions', title: content.metadataTitle, description: content.metadataDescription});
}

export default async function SolutionsPage({params}: PageProps<'/[locale]/solutions'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <SolutionsOverview content={getSolutionsOverview(locale)} />;
}
