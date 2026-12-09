import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {homeTestimonialKeys} from '@/data/home';
import {TestimonialsCarousel} from './testimonials-carousel';

export async function TestimonialsSection() {
  const t = await getTranslations('home.testimonials');

  return (
    <section id="testimonials" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium text-primary">{t('eyebrow')}</p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#3b0808] sm:text-[42px]">{t('title')}</h2>
            <p className="mt-3 max-w-[650px] text-sm leading-5 text-muted-foreground sm:text-lg sm:leading-6">{t('description')}</p>
          </div>
          <div className="text-right"><p className="font-heading text-4xl font-bold text-primary sm:text-[42px]">300+</p><p className="mt-1 text-sm text-primary sm:text-base">{t('clientCount')}</p></div>
        </div>
        <TestimonialsCarousel items={homeTestimonialKeys.map((key) => ({quote: t(`items.${key}.quote`), name: t(`items.${key}.name`)}))} />
      </Container>
    </section>
  );
}
