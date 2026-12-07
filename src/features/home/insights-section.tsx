import {ArrowRight, BarChart3} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {homeInsightArticles} from '@/data/home';
import {insightArticlePath} from '@/data/insights';

export async function InsightsSection() {
  const t = await getTranslations('home.insights');

  return (
    <section id="insights" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="w-fit rounded-full border border-[#d7d7d7] px-3 py-1.5 text-xs font-medium uppercase text-primary">{t('eyebrow')}</p><h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-heading sm:text-[42px]">{t('title')}</h2></div>
          <Button asChild><Link href="/insight">{t('all')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
        </div>
        <article className="grid overflow-hidden rounded-[20px] border border-palette-grey-light bg-white p-3 sm:grid-cols-[.78fr_1fr] sm:gap-5 sm:p-4">
          <Link href={insightArticlePath} aria-label={t('featuredTitle')} className="block min-h-[220px] rounded-[16px] bg-gradient-to-br from-[#bf3036] via-[#a8272e] to-[#641b21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:min-h-[274px]" style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(120deg,#b92c33,#641b21)', backgroundSize: '56px 56px,56px 56px,cover'}} />
          <div className="flex flex-col justify-center px-1 py-5 sm:px-3 sm:py-4"><div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full bg-[#f9e1e1] px-3 py-1 text-xs font-semibold text-primary"><span className="size-2 rounded-full bg-primary" />{t('featuredTag')}</span><span className="rounded-full border border-primary/60 px-3 py-1 text-xs text-primary">{t('featuredCategory')}</span></div><h3 className="mt-4 font-heading text-xl font-semibold leading-tight text-palette-grey-normal sm:text-[28px]"><Link href={insightArticlePath} className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t('featuredTitle')}</Link></h3><p className="mt-4 text-sm leading-6 text-content sm:text-base">{t('featuredDescription')}</p><div className="mt-5 flex flex-wrap items-end justify-between gap-3"><div className="flex items-center gap-3 text-xs text-content-subtle"><span className="grid size-9 place-items-center rounded-full bg-primary text-sm font-semibold text-white">B</span><span className="max-w-[220px]">{t('featuredMeta')}</span></div><Button asChild className="shrink-0"><Link href={insightArticlePath}>{t('read')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button></div></div>
        </article>
        <div className="mt-5 grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {homeInsightArticles.map((article, index) => <article key={article.key} className="group flex h-full flex-col overflow-hidden rounded-[18px] border border-palette-grey-light bg-white p-[10px]">
            <Link href="/insight" aria-label={t(`article.${article.key}.title`)} className="relative block aspect-[2.3/1] w-full shrink-0 rounded-[14px] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" style={{backgroundImage: `linear-gradient(rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.09) 1px,transparent 1px),linear-gradient(140deg,${index === 0 ? '#cf665b,#784943' : index === 1 ? '#ce685d,#78504c' : '#d0796b,#74504c'})`, backgroundSize: '56px 56px,56px 56px,cover', backgroundPosition: 'top left,top left,center'}}>
              <span className="rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold text-primary">{t(`article.${article.key}.category`)}</span>
              <span className="absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-full bg-[#271a19]/85 px-3 py-1.5 text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-within:opacity-100"><BarChart3 className="size-3" aria-hidden="true" />{t(`article.${article.key}.mentions`)}</span>
            </Link>
            <div className="flex flex-1 flex-col px-2 pt-4">
              <p className="text-xs text-content-subtle">{t(`article.${article.key}.date`)} <span className="px-1">|</span>{t(`article.${article.key}.readTime`)}</p>
              <h3 className="mt-3 font-heading text-base font-semibold leading-5 text-palette-grey-normal"><Link href="/insight" className="transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t(`article.${article.key}.title`)}</Link></h3>
              <p className="mt-3 mb-6 text-sm leading-5 text-content">{t(`article.${article.key}.description`)}</p>
              <div className="mt-auto flex items-center justify-between border-t border-palette-grey-light pt-4 text-xs"><span className="text-primary">{t('byline')}</span><Link href="/insight" className="inline-flex items-center gap-1 font-semibold text-palette-grey-normal">{t('read')} <ArrowRight className="size-3.5" aria-hidden="true" /></Link></div>
            </div>
          </article>)}
        </div>
      </Container>
    </section>
  );
}
