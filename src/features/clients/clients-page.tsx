import {getClientPageContent} from '@/data/clients';
import {ClientsCtaSection} from './clients-cta-section';
import {ClientsShowcaseSection} from './clients-showcase-section';
import {ClientTestimonialsSection} from './client-testimonials-section';

export async function ClientsPage({locale}: {locale: string}) {
  const content = getClientPageContent(locale);

  return (
    <>
      <ClientsShowcaseSection content={content} />
      <ClientTestimonialsSection />
      <ClientsCtaSection content={content} />
    </>
  );
}
