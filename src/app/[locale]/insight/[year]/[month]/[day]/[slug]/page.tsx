import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {InsightArticlePage} from '@/features/insights/insight-article-page';
import {featuredInsightSlug, getInsightArticleContent, insightArticle, insightArticlePath, isInsightArticle} from '@/data/insights';
import {buildMetadata} from '@/lib/seo';

type InsightArticleProps = PageProps<'/[locale]/insight/[year]/[month]/[day]/[slug]'>;

export function generateStaticParams() {
  return [{year: insightArticle.year, month: insightArticle.month, day: insightArticle.day, slug: featuredInsightSlug}];
}

export async function generateMetadata({params}: InsightArticleProps): Promise<Metadata> {
  const {locale, ...articleParams} = await params;
  if (!isInsightArticle(articleParams)) return {};
  const article = getInsightArticleContent(locale);
  return buildMetadata({locale, path: insightArticlePath, title: `${article.title} | Binokular`, description: article.description});
}

export default async function InsightArticleRoute({params}: InsightArticleProps) {
  const {locale, ...articleParams} = await params;
  setRequestLocale(locale);
  if (!isInsightArticle(articleParams)) notFound();
  return <InsightArticlePage locale={locale} />;
}
