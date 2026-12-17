import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {FeatureCarousel} from './feature-carousel';

export async function FeaturesSection() {
  const t = await getTranslations('home.features');
  const copy = {
    moreInformation: t('moreInformation'),
    previous: t('previous'),
    next: t('next'),
    slides: {
      social: {title: t('slides.social.title'), description: t('slides.social.description'), coverage: t('slides.social.coverage')},
      news: {title: t('slides.news.title'), description: t('slides.news.description'), coverage: t('slides.news.coverage')},
      research: {title: t('slides.research.title'), description: t('slides.research.description'), coverage: t('slides.research.coverage')},
    },
  };

  return (
    <section id="solutions" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <p className="mx-auto w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium text-primary">{t('eyebrow')}</p>
          <h2 className="mt-4 font-heading text-2xl font-bold leading-tight tracking-tight sm:text-4xl">{t('title')}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-lg">{t('description')}</p>
        </div>
        <FeatureCarousel copy={copy} />
      </Container>
    </section>
  );
}
