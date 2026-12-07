import {getClientPageContent} from '@/data/clients';
import {ClientIndustriesSection} from './client-industries-section';
import {ClientsCtaSection} from './clients-cta-section';
import {ClientsHeroSection} from './clients-hero-section';
import {ClientLogosSection} from './client-logos-section';
import {ClientTestimonialsSection} from './client-testimonials-section';

export async function ClientsPage({locale}: {locale: string}) {
  const content = getClientPageContent(locale);

  return (
    <>
      <ClientsHeroSection content={content} />
      <ClientLogosSection content={content} />
      <ClientIndustriesSection content={content} />
      <ClientTestimonialsSection />
      <ClientsCtaSection content={content} />
    </>
  );
}
