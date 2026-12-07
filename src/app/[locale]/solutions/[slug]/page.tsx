import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {SolutionPage} from '@/features/solutions/solution-page';
import {getSolution, getSolutionContent, solutionSlugs} from '@/data/solutions';
import {buildMetadata} from '@/lib/seo';

export function generateStaticParams() {
  return solutionSlugs.map((slug) => ({slug}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/solutions/[slug]'>): Promise<Metadata> {
  const {slug, locale} = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  const content = getSolutionContent(solution, locale);
  return buildMetadata({
    locale,
    path: `/solutions/${slug}`,
    title: `${content.title} | Binokular`,
    description: content.metaDescription ?? content.description,
  });
}

export default async function SolutionDetailPage({params}: PageProps<'/[locale]/solutions/[slug]'>) {
  const {slug, locale} = await params;
  setRequestLocale(locale);
  const solution = getSolution(slug);
  if (!solution) notFound();
  return <SolutionPage solution={solution} locale={locale} />;
}
