import {notFound} from 'next/navigation';
import {PageScaffold} from '@/components/layout/page-scaffold';

const products: Record<string, {name: string; description: string}> = {
  newstensity: {name: 'Newstensity', description: 'A dedicated page for news intensity tracking and media coverage analysis.'},
  socindex: {name: 'Socindex', description: 'A dedicated page for social media performance and audience benchmarking.'},
  jangkara: {name: 'Jangkara', description: 'A dedicated page for issue detection, early warning, and crisis monitoring.'},
};

export function generateStaticParams() {
  return Object.keys(products).map((slug) => ({slug}));
}

export default async function ProductDetailPage({params}: PageProps<'/[locale]/product/[slug]'>) {
  const {slug} = await params;
  const product = products[slug];
  if (!product) notFound();
  return <PageScaffold eyebrow={`Product · ${product.name}`} title={product.name} description={product.description} />;
}
