import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {PageScaffold} from '@/components/layout/page-scaffold';
import {careerRolePlaceholder, careerRoles, getCareerRole} from '@/data/careers';
import {buildMetadata} from '@/lib/seo';

export function generateStaticParams() {
  return careerRoles.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/about-us/career/[slug]'>): Promise<Metadata> {
  const {locale, slug} = await params;
  const role = getCareerRole(slug);
  if (!role) return {};
  return buildMetadata({locale, path: `/about-us/career/${slug}`, title: `${role.title} | Binokular`});
}

export default async function CareerDetailPage({params}: PageProps<'/[locale]/about-us/career/[slug]'>) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const role = getCareerRole(slug);
  if (!role) notFound();
  return <PageScaffold eyebrow={careerRolePlaceholder.eyebrow} title={role.title} description={careerRolePlaceholder.description} />;
}
