import {getClientPageContent} from '@/data/clients';
import {ClientsCtaSection} from './clients-cta-section';
import {ClientsShowcaseSection} from './clients-showcase-section';
import {TestimonialsSection} from '@/components/sections/testimonials-section';

export async function ClientsPage({locale}: {locale: string}) {
  const content = getClientPageContent(locale);

  return (
    <>
      <ClientsShowcaseSection content={content} />
      <TestimonialsSection />
      <ClientsCtaSection content={content} />
    </>
  );
}
