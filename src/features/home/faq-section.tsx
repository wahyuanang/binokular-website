import {Mail} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {homeFaqKeys} from '@/data/home';
import {FaqAccordion} from './faq-accordion';

export async function FaqSection() {
  const t = await getTranslations('home.faq');

  return (
    <section id="faq" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14">
          <div>
            <p className="w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium text-primary">{t('eyebrow')}</p>
            <h2 className="mt-4 max-w-xl font-heading text-2xl font-bold leading-tight tracking-tight sm:text-4xl">{t('title')}</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground sm:text-lg">{t('description')}</p>
            <div className="relative isolate mt-8 overflow-hidden rounded-3xl bg-palette-grey-normal px-6 py-7 text-center text-white sm:px-8 sm:py-10">
              <div className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-36 w-[75%] -translate-y-1/2 rounded-full bg-primary/70 blur-[60px]" />
              <h3 className="font-heading text-xl font-semibold sm:text-2xl">{t('contactTitle')}</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/80">{t('contactDescription')}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Button asChild variant="light" size="md"><a href="https://wa.me/6281225118856" target="_blank" rel="noreferrer">{t('whatsapp')} <WhatsAppIcon className="size-5 text-[#399659]" aria-hidden="true" /></a></Button>
                <Button asChild variant="light" size="md" className="[&_svg]:!size-5"><a href="mailto:hello@binokular.net">{t('email')} <Mail className="text-primary" aria-hidden="true" /></a></Button>
              </div>
            </div>
          </div>
          <FaqAccordion items={homeFaqKeys.map((key) => ({question: t(`items.${key}.question`), answer: t(`items.${key}.answer`)}))} />
        </div>
      </Container>
    </section>
  );
}

