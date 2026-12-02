import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {HeroSection} from '@/app/[locale]/components/home/hero-section';
import {BinokularInActionSection} from '@/app/[locale]/components/home/action-section';
import {FeaturesSection} from '@/app/[locale]/components/home/features-section';
import {ClientLogosSection} from '@/app/[locale]/components/home/client-logos-section';
import {PerformanceSection} from '@/app/[locale]/components/home/performance-section';
import {TestimonialsSection, ContactCtaSection, InsightsSection} from '@/app/[locale]/components/home/trust-sections';
import {FaqSection} from '@/app/[locale]/components/home/faq-section';
import {FloatingActions} from '@/components/ui/floating-actions';
import {homeFaqKeys} from '@/data/home';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('metadata');
  return {
    title: t('title'),
    description: t('description'),
    openGraph: {title: t('title'), description: t('description'), type: 'website'},
  };
}

export default async function HomePage() {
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
