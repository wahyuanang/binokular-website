import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {SolutionDetailPage} from '@/app/[locale]/components/solutions/solution-detail-page';
import {solutionPages, type SolutionSlug} from '@/data/solutions';

type SolutionPageProps = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return Object.keys(solutionPages).map((slug) => ({slug}));
}

export async function generateMetadata({params}: SolutionPageProps): Promise<Metadata> {
  const {slug} = await params;
  const solution = solutionPages[slug as SolutionSlug];
  if (!solution) return {title: 'Solution | Binokular'};

  return {title: `${solution.title} | Binokular`, description: solution.description};
}

export default async function SolutionPage({params}: SolutionPageProps) {
  const {slug} = await params;
  const solution = solutionPages[slug as SolutionSlug];
  if (!solution) notFound();

  return <SolutionDetailPage solution={solution} />;
}
