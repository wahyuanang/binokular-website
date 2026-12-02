import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {HeroVisual} from './hero-visual';

export async function HeroSection() {
  const t = await getTranslations('home.hero');
  const titleSecond = t('titleSecond').split(' ');
  const notificationItems = ['newsTrending', 'socialVolume', 'earlyWarning', 'audienceInsight', 'sentimentShift', 'mediaMonitoring'].map((key) => t(`notifications.${key}`));

  return (
    <section id="home" className="hero-grid relative isolate overflow-hidden bg-[#fffafa] pb-0 pt-8 sm:pt-10">
      <Image
        src="/images/home/Backgorund Hero Binokular.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-top opacity-35"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,.72)_0%,rgba(255,251,251,.35)_48%,rgba(255,255,255,.78)_100%)]" />
      <Container>
        <div className="mx-auto max-w-[1165px] text-center">
          <p className="mx-auto w-fit rounded-full border border-[#d0d0d1] bg-white/85 px-3 py-2 text-xs font-medium tracking-[0.06em] text-primary sm:text-sm">{t('eyebrow')}</p>
          <h1 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-[-0.035em] text-[#161518] sm:text-4xl lg:text-5xl lg:leading-14">
            {t('titleLead')} <span className="text-primary">{t('titleAccent')}</span>
            <br className="hidden sm:block" /> <span className="text-primary">{titleSecond.slice(0, 2).join(' ')}</span>{' '}{titleSecond.slice(2).join(' ')}
          </h1>
          <p className="mx-auto mt-4 max-w-4xl text-sm leading-6 text-[#595959] sm:text-base sm:leading-[27px]">{t('description')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/trial-submission" className="inline-flex h-11 items-center justify-center rounded-[10px] bg-primary px-6 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t('primaryCta')} <ArrowRight className="ml-2 size-4" aria-hidden="true" /></Link>
            <Link href="/product" className="inline-flex h-11 items-center justify-center rounded-[10px] border border-primary bg-white/70 px-6 font-heading text-sm font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t('secondaryCta')}</Link>
          </div>
        </div>
      </Container>
      <HeroVisual items={notificationItems} />
    </section>
  );
}
