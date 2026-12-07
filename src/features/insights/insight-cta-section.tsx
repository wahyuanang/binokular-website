import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';

export async function InsightCtaSection({title, description}: {title: string; description: string}) {
  const t = await getTranslations('insight');

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-palette-grey-normal px-6 py-14 text-center text-white sm:px-12 sm:py-20" style={{backgroundImage: 'radial-gradient(ellipse at left,rgba(150,25,34,.55),transparent 52%)'}}>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{description}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild><Link href="/trial-submission">{t('requestDemo')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline-light"><Link href="/trial-submission">{t('talkToSales')}</Link></Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
