import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';

export default async function NotFoundPage() {
  const t = await getTranslations('notFound');

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <title>{t('metaTitle')}</title>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-primary">{t('eyebrow')}</p>
          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">{t('title')}</h1>
          <p className="mt-6 text-lg leading-8 text-foreground/70">{t('description')}</p>
          <Button asChild size="lg" className="mt-8 px-6 font-semibold">
            <Link href="/">
              {t('backHome')} <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
