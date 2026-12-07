import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {PageScaffold} from '@/components/layout/page-scaffold';
import {placeholderPages} from '@/data/placeholder-pages';
import {buildMetadata} from '@/lib/seo';

const page = placeholderPages.trial;

export async function generateMetadata({params}: PageProps<'/[locale]/trial-submission'>): Promise<Metadata> {
  const {locale} = await params;
  return buildMetadata({locale, path: '/trial-submission', title: page.metaTitle});
}

export default async function TrialSubmissionPage({params}: PageProps<'/[locale]/trial-submission'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <PageScaffold eyebrow={page.eyebrow} title={page.title} description={page.description} />;
}
