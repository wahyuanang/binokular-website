import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {homeUseCases} from '@/data/home';
import {ActionUseCases} from '@/components/sections/action-use-cases';

export async function BinokularInActionSection() {
  const t = await getTranslations('home.action');
  const items = homeUseCases.map((item) => ({
    number: item.number,
    navTitle: t(`cases.${item.key}.navTitle`),
    title: t(`cases.${item.key}.title`),
    description: t(`cases.${item.key}.description`),
    points: item.points.map((point) => t(`cases.${item.key}.points.${point}`)),
    image: item.image,
    imageAlt: t(`cases.${item.key}.imageAlt`),
  }));

  return (
    <section id="impact" className="bg-surface-muted py-12 sm:py-16 lg:py-20">
      <Container>
        <ActionUseCases
          compactMobile
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
          items={items}
        />
      </Container>
    </section>
  );
}
