import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {DigitalResearchPage} from '@/app/[locale]/components/solutions/digital-research';
import {NewsMonitoringPage} from '@/app/[locale]/components/solutions/news-monitoring';
import {SocialMediaMonitoringPage} from '@/app/[locale]/components/solutions/social-media-monitoring';
import {solutionPages, type SolutionSlug} from '@/data/solutions';

type SolutionPageProps = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return Object.keys(solutionPages).map((slug) => ({slug}));
}

export async function generateMetadata({params}: SolutionPageProps): Promise<Metadata> {
  const {slug} = await params;
  const solution = solutionPages[slug as SolutionSlug];
  if (!solution) return {title: 'Solution | Binokular'};

  return {title: `${solution.title} | Binokular`, description: solution.metaDescription ?? solution.description};
}

export default async function SolutionPage({params}: SolutionPageProps) {
  const {slug} = await params;
  if (slug === 'news-monitoring') return <NewsMonitoringPage />;
  if (slug === 'social-media-monitoring') return <SocialMediaMonitoringPage />;
  if (slug === 'digital-research') return <DigitalResearchPage />;

  notFound();
}
