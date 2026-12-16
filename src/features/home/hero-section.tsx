import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {HeroVisual} from './hero-visual';

export async function HeroSection() {
  const t = await getTranslations('home.hero');
  const titleSecond = t('titleSecond').split(' ');
  const notificationItems = ['newsTrending', 'socialVolume', 'earlyWarning', 'audienceInsight', 'sentimentShift', 'mediaMonitoring', 'competitorMention', 'reportReady', 'keywordSpike', 'crisisRisk'].map((key) => t(`notifications.${key}`));

  return (
    <section id="home" className="hero-grid relative isolate overflow-hidden bg-surface-blush pb-0 pt-8 sm:pt-10">
      <Image
        src="/images/home/background-hero-binokular.webp"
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
          <h1 className="mt-5 font-heading text-[28px] font-bold leading-tight tracking-[-0.035em] text-palette-grey-normal sm:text-4xl lg:text-5xl lg:leading-14">
            {t('titleLead')} <span className="text-primary">{t('titleAccent')}</span>
            <br className="hidden sm:block" /> <span className="text-primary">{titleSecond.slice(0, 2).join(' ')}</span>{' '}{titleSecond.slice(2).join(' ')}
          </h1>
          <p className="mx-auto mt-4 max-w-4xl text-sm leading-6 text-muted-foreground sm:text-lg sm:leading-[27px]">{t('description')}</p>
          <div className="mx-auto mt-6 flex max-w-sm flex-col justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap">
            <Button asChild size="md" className="px-6 font-heading font-semibold"><Link href="/trial-submission">{t('primaryCta')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline-primary" size="md" className="px-6 font-heading font-semibold"><Link href="/product/bino-premium">{t('secondaryCta')}</Link></Button>
          </div>
        </div>
      </Container>
      <HeroVisual
        items={notificationItems}
        showcaseAlt={t('showcaseAlt')}
      />
    </section>
  );
}
