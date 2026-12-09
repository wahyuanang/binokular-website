import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {TestimonialsCarousel} from '@/components/sections/testimonials-carousel';
import {homeTestimonialKeys} from '@/data/home';

export async function ClientTestimonialsSection() {
  const t = await getTranslations('home.testimonials');

  return (
    <section className="bg-surface-muted py-12 sm:py-16">
      <Container>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-3xl"><span className="inline-flex rounded-full border border-[#d7d5d6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">{t('eyebrow')}</span><h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-[#3b0808] sm:text-4xl">{t('title')}</h2><p className="mt-2 max-w-3xl text-base leading-7 text-primary sm:text-lg">{t('description')}</p></div>
          <div className="text-right"><p className="font-heading text-4xl font-semibold text-primary sm:text-5xl">300+</p><p className="mt-1 text-sm text-primary sm:text-base">{t('clientCount')}</p></div>
        </div>
        <TestimonialsCarousel items={homeTestimonialKeys.map((key) => ({quote: t(`items.${key}.quote`), name: t(`items.${key}.name`)}))} />
      </Container>
    </section>
  );
}
