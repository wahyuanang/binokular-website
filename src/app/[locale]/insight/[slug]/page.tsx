import {notFound} from 'next/navigation';
import {PageScaffold} from '@/components/layout/page-scaffold';

const insightTypes: Record<string, string> = {
  analysis: 'Analysis',
  'press-release': 'Press Release',
};

export function generateStaticParams() {
  return Object.keys(insightTypes).map((slug) => ({slug}));
}

export default async function InsightDetailPage({params}: PageProps<'/[locale]/insight/[slug]'>) {
  const {slug} = await params;
  const title = insightTypes[slug];
  if (!title) notFound();
  return <PageScaffold eyebrow="Insight" title={title} description={`The ${title.toLowerCase()} detail template is ready for article content and publishing metadata.`} />;
}
