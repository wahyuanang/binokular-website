import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {careerRoles, getCareerRole, getCareerRoleDetails} from '@/data/careers';
import {CareerRoleDetailPage} from '@/features/careers/career-role-detail-page';
import {buildMetadata} from '@/lib/seo';

export function generateStaticParams() {
  return careerRoles.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/about-us/career/[slug]'>): Promise<Metadata> {
  const {locale, slug} = await params;
  const role = getCareerRole(slug);
  if (!role) return {};
  const description = getCareerRoleDetails(slug, locale)?.about;
  return buildMetadata({locale, path: `/about-us/career/${slug}`, title: `${role.title} | Binokular`, description});
}

export default async function CareerDetailPage({params}: PageProps<'/[locale]/about-us/career/[slug]'>) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const role = getCareerRole(slug);
  const details = getCareerRoleDetails(slug, locale);
  if (!role || !details) notFound();
  return <CareerRoleDetailPage role={role} details={details} locale={locale} />;
}
