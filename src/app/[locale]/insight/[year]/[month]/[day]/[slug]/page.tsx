import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { InsightArticlePage } from "@/features/insights/insight-article-page";
import { featuredInsightSlug, insightArticle } from "@/data/insights";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return [
    {
      year: insightArticle.year,
      month: insightArticle.month,
      day: insightArticle.day,
      slug: featuredInsightSlug,
    },
  ];
}

type InsightArticleParams = {
  params: Promise<{
    locale: string;
    year: string;
    month: string;
    day: string;
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: InsightArticleParams): Promise<Metadata> {
  const { locale, year, month, day, slug } = await params;
  if (
    year !== insightArticle.year ||
    month !== insightArticle.month ||
    day !== insightArticle.day ||
    slug !== featuredInsightSlug
  )
    return {};
  const article = insightArticle.content[locale === "id" ? "id" : "en"];
  return buildMetadata({
    locale,
    path: `/insight/${year}/${month}/${day}/${slug}`,
    title: `${article.title} | Binokular`,
    description: article.description,
  });
}

export default async function InsightArticleRoute({
  params,
}: InsightArticleParams) {
  const { locale, year, month, day, slug } = await params;
  setRequestLocale(locale);
  if (
    year !== insightArticle.year ||
    month !== insightArticle.month ||
    day !== insightArticle.day ||
    slug !== featuredInsightSlug
  )
    notFound();
  return <InsightArticlePage locale={locale} />;
}
