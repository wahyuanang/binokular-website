import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';

export async function ContactCtaSection() {
  const t = await getTranslations('home.contactCta');

  return (
    <section id="contact" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="relative isolate grid min-h-[328px] overflow-hidden rounded-2xl bg-palette-grey-normal px-6 py-8 text-white sm:px-9 sm:py-10 lg:grid-cols-[1fr_.8fr] lg:items-center lg:px-[4.5%]">
          <div className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-48 w-[48%] rounded-full bg-[#8c252a]/70 blur-[80px]" />
          <div className="max-w-[610px]">
            <h2 className="font-heading text-2xl font-semibold leading-[1.12] sm:text-[30px]">{t('title')}</h2>
            <p className="mt-3 max-w-[590px] text-sm leading-5 text-white/85 sm:text-base sm:leading-[1.4]">{t('description')}</p>
            <Button asChild variant="white" className="mt-5 px-5 font-semibold"><Link href="/trial-submission">{t('join')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
          </div>
          <div className="relative mx-auto -mb-16 mt-8 flex h-[250px] w-full max-w-[400px] translate-y-5 items-end justify-center overflow-hidden sm:h-[290px] lg:mb-[-72px] lg:mt-0 lg:h-[290px] lg:translate-y-7">
            <Image src="/images/home/phone-socindex.webp" alt={t('phoneScreensAlt')} width={1040} height={2140} quality={90} className="relative z-10 h-[255px] w-auto translate-x-7 rotate-[-7deg] rounded-[24px] object-cover shadow-2xl sm:h-[310px]" />
            <Image src="/images/home/phone-newstensity.webp" alt="" width={1040} height={2140} quality={90} className="relative h-[225px] w-auto -translate-x-2 rotate-[8deg] rounded-[24px] object-cover shadow-2xl sm:h-[275px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
