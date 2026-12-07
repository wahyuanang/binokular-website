import {getTranslations} from 'next-intl/server';
import {FloatingActionButtons} from './floating-action-buttons';

export async function FloatingActions() {
  const t = await getTranslations('home.floating');

  return <FloatingActionButtons groupLabel={t('groupLabel')} testimonialsLabel={t('testimonials')} whatsappLabel={t('whatsapp')} />;
}
