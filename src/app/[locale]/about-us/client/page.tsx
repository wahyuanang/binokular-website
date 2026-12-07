import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {getClientPageContent} from '@/data/clients';
import {ClientsPage} from '@/features/clients/clients-page';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/about-us/client'>): Promise<Metadata> {
  const {locale} = await params;
  const content = getClientPageContent(locale);
  return buildMetadata({locale, path: '/about-us/client', title: content.metaTitle, description: content.metaDescription});
}

export default async function ClientPage({params}: PageProps<'/[locale]/about-us/client'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <ClientsPage locale={locale} />;
}
