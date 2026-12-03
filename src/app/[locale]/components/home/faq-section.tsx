import {Mail, MessageCircle} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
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
            <h2 className="mt-4 max-w-xl font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{t('title')}</h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-[#595959] sm:text-base">{t('description')}</p>
            <div className="relative isolate mt-8 overflow-hidden rounded-[24px] bg-[#171517] px-6 py-7 text-center text-white sm:px-8 sm:py-10">
              <div className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-36 w-[75%] -translate-y-1/2 rounded-full bg-primary/70 blur-[60px]" />
              <h3 className="font-heading text-2xl font-semibold">{t('contactTitle')}</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-white/80">{t('contactDescription')}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a href="https://wa.me/6281225118856" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-sm font-medium text-[#2a1617] transition-colors hover:bg-[#f9e9e9]">{t('whatsapp')} <MessageCircle className="size-4 text-[#399659]" aria-hidden="true" /></a>
                <a href="mailto:hello@binokular.net" className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-sm font-medium text-[#2a1617] transition-colors hover:bg-[#f9e9e9]">{t('email')} <Mail className="size-4 text-primary" aria-hidden="true" /></a>
              </div>
            </div>
          </div>
          <FaqAccordion items={homeFaqKeys.map((key) => ({question: t(`items.${key}.question`), answer: t(`items.${key}.answer`)}))} />
        </div>
      </Container>
    </section>
  );
}

