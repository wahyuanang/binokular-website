import type {Metadata} from 'next';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {HeroSection} from '@/features/home/hero-section';
import {BinokularInActionSection} from '@/features/home/action-section';
import {FeaturesSection} from '@/features/home/features-section';
import {ClientLogosSection} from '@/features/home/client-logos-section';
import {PerformanceSection} from '@/features/home/performance-section';
import {TestimonialsSection} from '@/components/sections/testimonials-section';
import {ContactCtaSection} from '@/features/home/contact-cta-section';
import {InsightsSection} from '@/features/home/insights-section';
import {FaqSection} from '@/features/home/faq-section';
import {FloatingActions} from '@/components/layout/floating-actions';
import {homeFaqKeys} from '@/data/home';
import {buildMetadata} from '@/lib/seo';

export async function generateMetadata({params}: PageProps<'/[locale]'>): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'metadata'});
  return buildMetadata({locale, title: t('title'), description: t('description')});
}

export default async function HomePage({params}: PageProps<'/[locale]'>) {
  const {locale} = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home.faq');
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: homeFaqKeys.map((key) => ({
      '@type': 'Question',
      name: t(`items.${key}.question`),
      acceptedAnswer: {'@type': 'Answer', text: t(`items.${key}.answer`)},
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(faqSchema).replace(/</g, '\\u003c')}} />
      <HeroSection />
      <BinokularInActionSection />
      <FeaturesSection />
      <PerformanceSection />
      <ClientLogosSection />
      <TestimonialsSection />
      <ContactCtaSection />
      <InsightsSection />
      <FaqSection />
      <FloatingActions />
    </>
  );
}
