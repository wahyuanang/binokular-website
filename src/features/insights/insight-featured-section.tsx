import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {formatDate} from '@/lib/locale';
import {getInsightArticleMeta, getInsightArticleContent, getInsightListingContent, insightArticle, insightArticlePath} from '@/data/insights';
import {InsightChart} from './insight-chart';

export async function InsightFeaturedSection({locale}: {locale: string}) {
  const t = await getTranslations('insight');
  const content = getInsightListingContent(locale);
  const article = getInsightArticleContent(locale);
  const meta = getInsightArticleMeta(locale);

  return (
    <section className="pb-16 pt-2 sm:pb-20">
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><h2 className="font-heading text-2xl font-bold sm:text-3xl">{content.featured.title}</h2><p className="text-sm text-[#929095]">{content.featured.updated}</p></div>
        <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
          <article className="rounded-[26px] border border-palette-grey-light bg-white p-4 shadow-sm sm:p-5">
            <Link href={insightArticlePath} className="block"><InsightChart peakLabel={article.chartPeak} ariaLabel={article.chartAriaLabel} /></Link>
            <div className="px-1 pb-1 pt-5 sm:px-2 sm:pt-6">
              <div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full bg-[#f9e1e1] px-3 py-1 text-xs font-semibold text-primary"><i className="size-2 rounded-full bg-primary" />{t('newBadge')}</span><span className="rounded-full border border-primary/60 px-3 py-1 text-xs text-primary">{meta.category}</span></div>
              <Link href={insightArticlePath} className="block"><h3 className="mt-4 font-heading text-2xl font-semibold leading-tight text-palette-grey-normal hover:text-primary sm:text-3xl">{article.title}</h3></Link>
              <p className="mt-3 text-sm leading-6 text-content sm:text-base">{article.description}</p>
              <div className="mt-5 flex flex-wrap items-end justify-between gap-4"><div className="flex items-center gap-3 text-xs text-content-subtle"><span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-white">B</span><span><b className="block text-content-strong">{meta.author}</b>{formatDate(insightArticle.date, locale)} <span className="px-1">·</span> {meta.readTime}</span></div><Button asChild><Link href={insightArticlePath}>{t('readAnalysis')} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button></div>
            </div>
          </article>
          <aside className="flex flex-col rounded-[26px] bg-palette-grey-normal p-6 text-white sm:p-8">
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-blush"><i className="size-2 rounded-full bg-primary" />{content.mostRead.eyebrow}</p>
            <h2 className="mt-4 font-heading text-2xl font-semibold">{content.mostRead.title}</h2>
            <p className="mt-1 text-sm text-white/45">{content.mostRead.period}</p>
            <ol className="mt-5 divide-y divide-white/10">{meta.related.map((item, index) => <li key={item.title} className="flex gap-4 py-4"><span className="font-heading text-xl font-semibold text-brand-blush">0{index + 1}</span><div><p className="text-[10px] uppercase text-white/40">{item.category}</p><Link href={insightArticlePath} className="mt-1 block text-sm font-semibold leading-5 hover:text-brand-blush">{item.title}</Link><p className="mt-1 text-xs text-white/45">{formatDate(item.date, locale)} <span className="px-1">·</span> {item.readTime}</p></div></li>)}</ol>
            <Link href="#all-insights" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">{content.mostRead.seeAll} <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </aside>
        </div>
      </Container>
    </section>
  );
}
