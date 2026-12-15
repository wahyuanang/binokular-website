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
          {/* Laptop + tablets for all five products, exported from Figma ("Devices / Home"). */}
          <div className="relative mx-auto mt-8 w-full max-w-[480px] lg:-my-4 lg:mt-0">
            <Image src="/images/home/cta-devices-home.webp" alt={t('deviceScreensAlt')} width={1440} height={1149} quality={100} sizes="(min-width: 1024px) 960px, 100vw" className="h-auto w-full" />
          </div>
        </div>
      </Container>
    </section>
  );
}
