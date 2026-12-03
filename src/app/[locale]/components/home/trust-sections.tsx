import Image from 'next/image';
import {Link} from '@/i18n/navigation';
import {ArrowRight, BarChart3} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {homeInsightArticles, homeTestimonialKeys} from '@/data/home';
import {TestimonialsCarousel} from './testimonials-carousel';

export async function TestimonialsSection() {
  const t = await getTranslations('home.testimonials');

  return (
    <section id="testimonials" className="scroll-mt-24 bg-[#f3f4f6] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-8 flex flex-wrap items-start justify-between gap-6">
          <div className="max-w-2xl">
            <p className="w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium text-primary">{t('eyebrow')}</p>
            <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#3b0808] sm:text-[42px]">{t('title')}</h2>
            <p className="mt-3 max-w-[650px] text-sm leading-5 text-primary sm:text-lg sm:leading-6">{t('description')}</p>
          </div>
          <div className="text-right"><p className="font-heading text-4xl font-bold text-primary sm:text-[42px]">300+</p><p className="mt-1 text-sm text-primary sm:text-base">{t('clientCount')}</p></div>
        </div>
        <TestimonialsCarousel items={homeTestimonialKeys.map((key) => ({quote: t(`items.${key}.quote`), name: t(`items.${key}.name`)}))} />
      </Container>
    </section>
  );
}

export async function ContactCtaSection() {
  const t = await getTranslations('home.contactCta');

  return (
    <section id="contact" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="relative isolate grid min-h-[328px] overflow-hidden rounded-2xl bg-[#171517] px-6 py-8 text-white sm:px-9 sm:py-10 lg:grid-cols-[1fr_.8fr] lg:items-center lg:px-[4.5%]">
          <div className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-48 w-[48%] rounded-full bg-[#8c252a]/70 blur-[80px]" />
          <div className="max-w-[610px]">
            <h2 className="font-heading text-2xl font-semibold leading-[1.12] sm:text-[30px]">{t('title')}</h2>
            <p className="mt-3 max-w-[590px] text-sm leading-5 text-white/85 sm:text-base sm:leading-[1.4]">{t('description')}</p>
            <Link href="/trial-submission" className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-white px-5 text-sm font-semibold text-primary transition-colors hover:bg-white/90">{t('join')} <ArrowRight className="ml-2 size-4" aria-hidden="true" /></Link>
          </div>
          <div className="relative mx-auto -mb-16 mt-8 flex h-[250px] w-full max-w-[400px] translate-y-5 items-end justify-center overflow-hidden sm:h-[290px] lg:mb-[-72px] lg:mt-0 lg:h-[290px] lg:translate-y-7">
            <Image src="/images/home/phone-socindex.png" alt={t('phoneScreensAlt')} width={1040} height={2140} className="relative z-10 h-[255px] w-auto translate-x-7 rotate-[-7deg] rounded-[24px] object-cover shadow-2xl sm:h-[310px]" />
            <Image src="/images/home/phone-newstensity.png" alt="" width={1040} height={2140} className="relative h-[225px] w-auto -translate-x-2 rotate-[8deg] rounded-[24px] object-cover shadow-2xl sm:h-[275px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

export async function InsightsSection() {
  const t = await getTranslations('home.insights');

  return (
    <section id="insights" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="w-fit rounded-full border border-[#d7d7d7] px-3 py-1.5 text-xs font-medium uppercase text-primary">{t('eyebrow')}</p><h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#211514] sm:text-[42px]">{t('title')}</h2></div>
          <Link href="/insight" className="inline-flex items-center gap-2 rounded-[10px] bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover">{t('all')} <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <article className="grid overflow-hidden rounded-[20px] border border-[#e6e6e6] bg-white p-3 sm:grid-cols-[.78fr_1fr] sm:gap-5 sm:p-4">
          <div className="min-h-[220px] rounded-[16px] bg-gradient-to-br from-[#bf3036] via-[#a8272e] to-[#641b21] sm:min-h-[274px]" style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(120deg,#b92c33,#641b21)', backgroundSize: '56px 56px,56px 56px,cover'}} aria-label={t('featureVisual')} role="img" />
          <div className="flex flex-col justify-center px-1 py-5 sm:px-3 sm:py-4"><div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full bg-[#f9e1e1] px-3 py-1 text-xs font-semibold text-primary"><span className="size-2 rounded-full bg-primary" />{t('featuredTag')}</span><span className="rounded-full border border-primary/60 px-3 py-1 text-xs text-primary">{t('featuredCategory')}</span></div><h3 className="mt-4 font-heading text-xl font-semibold leading-tight text-[#191719] sm:text-[28px]">{t('featuredTitle')}</h3><p className="mt-4 text-sm leading-6 text-[#666] sm:text-base">{t('featuredDescription')}</p><div className="mt-5 flex flex-wrap items-end justify-between gap-3"><div className="flex items-center gap-3 text-xs text-[#888]"><span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">B</span><span className="max-w-[220px]">{t('featuredMeta')}</span></div><Link href="/insight" className="inline-flex shrink-0 items-center gap-2 rounded-[10px] bg-primary px-4 py-2.5 text-sm font-medium text-white">{t('read')} <ArrowRight className="size-4" aria-hidden="true" /></Link></div></div>
        </article>
        <div className="mt-5 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {homeInsightArticles.map((article, index) => <article key={article.key} className="flex h-full flex-col overflow-hidden rounded-[18px] border border-[#e6e6e6] bg-white p-[10px]">
            <div className="relative aspect-[2.3/1] w-full shrink-0 rounded-[14px] p-3" style={{backgroundImage: `linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(140deg,${index === 0 ? '#cf665b,#784943' : index === 1 ? '#ce685d,#78504c' : '#d0796b,#74504c'})`, backgroundSize: '56px 56px,56px 56px,cover', backgroundPosition: 'top left,top left,center'}}>
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary">{t(`article.${article.key}.category`)}</span>
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-[#271a19]/85 px-3 py-1.5 text-[10px] font-medium text-white"><BarChart3 className="size-3" aria-hidden="true" />{t(`article.${article.key}.mentions`)}</span>
            </div>
            <div className="flex flex-1 flex-col px-2 pt-4">
              <p className="text-xs text-[#888]">{t(`article.${article.key}.date`)} <span className="px-1">|</span>{t(`article.${article.key}.readTime`)}</p>
              <h3 className="mt-3 font-heading text-base font-semibold leading-5 text-[#191719]">{t(`article.${article.key}.title`)}</h3>
              <p className="mt-3 mb-6 text-sm leading-5 text-[#666]">{t(`article.${article.key}.description`)}</p>
              <div className="mt-auto flex items-center justify-between border-t border-[#e7e7e7] pt-4 text-xs"><span className="text-primary">{t('byline')}</span><Link href="/insight" className="inline-flex items-center gap-1 font-semibold text-[#191719]">{t('read')} <ArrowRight className="size-3.5" aria-hidden="true" /></Link></div>
            </div>
          </article>)}
        </div>
      </Container>
    </section>
  );
}

