import {notFound} from 'next/navigation';
import {PageScaffold} from '@/components/layout/page-scaffold';

const roles = ['media-analyst', 'product-designer', 'software-engineer'];

export function generateStaticParams() {
  return roles.map((slug) => ({slug}));
}

export default async function CareerDetailPage({params}: PageProps<'/[locale]/about-us/career/[slug]'>) {
  const {slug} = await params;
  if (!roles.includes(slug)) notFound();
  const title = slug.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');
  return <PageScaffold eyebrow="Careers · Open role" title={title} description="The role detail template is ready for responsibilities, qualifications, and application instructions." />;
}
