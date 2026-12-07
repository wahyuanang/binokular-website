import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {PageScaffold} from '@/components/layout/page-scaffold';
import {getInsightCategory, insightCategories, insightCategoryPlaceholder} from '@/data/insights';
import {buildMetadata} from '@/lib/seo';

export function generateStaticParams() {
  return insightCategories.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/insight/[slug]'>): Promise<Metadata> {
  const {locale, slug} = await params;
  const category = getInsightCategory(slug);
  if (!category) return {};
  return buildMetadata({locale, path: `/insight/${slug}`, title: `${category.title} | Binokular`});
}

export default async function InsightDetailPage({params}: PageProps<'/[locale]/insight/[slug]'>) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const category = getInsightCategory(slug);
  if (!category) notFound();
  return (
    <PageScaffold
      eyebrow={insightCategoryPlaceholder.eyebrow}
      title={category.title}
      description={insightCategoryPlaceholder.description(category.title)}
    />
  );
}
