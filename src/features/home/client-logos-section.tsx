import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {SectionHeading} from './section-heading';
import {ClientLogoMarquee} from './client-logo-marquee';
import {homePartners} from '@/data/home';

export async function ClientLogosSection() {
  const t = await getTranslations('home.clients');

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} description={t('description')} />
        <div className="overflow-hidden rounded-2xl bg-white py-4 shadow-[0_12px_32px_-22px_rgba(22,21,24,.35)] sm:py-5">
          <ClientLogoMarquee clients={homePartners} label={t('logoRegion')} />
        </div>
      </Container>
    </section>
  );
}
