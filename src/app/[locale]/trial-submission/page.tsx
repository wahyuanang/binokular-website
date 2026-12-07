import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {TrialSubmissionPage} from '@/features/trial-submission/trial-submission-page';
import {getTrialSubmissionContent} from '@/data/trial-submission';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]/trial-submission'>): Promise<Metadata> {
  const {locale} = await params;
  const {meta} = getTrialSubmissionContent(locale);
  return buildMetadata({locale, path: '/trial-submission', title: meta.title, description: meta.description});
}

export default async function TrialSubmissionRoute({params}: PageProps<'/[locale]/trial-submission'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  return <TrialSubmissionPage locale={locale} />;
}
