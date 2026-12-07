import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {PageScaffold} from '@/components/layout/page-scaffold';
import {placeholderPages} from '@/data/placeholder-pages';
import {buildMetadata} from '@/lib/seo';

const page = placeholderPages.clients;

export async function generateMetadata({params}: PageProps<'/[locale]/about-us/client'>): Promise<Metadata> {
  const {locale} = await params;
  return buildMetadata({locale, path: '/about-us/client', title: page.metaTitle});
}

export default async function ClientPage({params}: PageProps<'/[locale]/about-us/client'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <PageScaffold eyebrow={page.eyebrow} title={page.title} description={page.description} />;
}
