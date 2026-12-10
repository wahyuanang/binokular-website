import {ArrowRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {getInsightArticleContent, insightArticle, insightArticlePath} from '@/data/insights';
import {InsightArticleCard} from './insight-article-card';
import {InsightArticleHero} from './insight-article-hero';
import {InsightArticleToc} from './insight-article-toc';
import {InsightShareDialog} from './insight-share-dialog';
import {InsightShareLinks} from './insight-share-links';

type PlatformSentiment = {title: string; note: string; rows: ReadonlyArray<{name: string; value: number}>};

function InsightPlatformSentiment({data}: {data: PlatformSentiment}) {
  return (
    <div className="mt-7 rounded-[20px] border border-palette-grey-light bg-white p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between gap-3"><h3 className="font-semibold">{data.title}</h3><span className="text-[10px] text-[#aaa]">{data.note}</span></div>
      {data.rows.map(({name, value}) => (
        <div key={name} className="mb-4 grid grid-cols-[100px_1fr_36px] items-center gap-3 text-xs last:mb-0">
          <span className="text-content-muted">{name}</span>
          <span className="h-2 overflow-hidden rounded-full bg-palette-red-light-hover"><i className="block h-full rounded-full bg-primary" style={{width: `${value}%`}} /></span>
          <b>{value}%</b>
        </div>
      ))}
    </div>
  );
}

export async function InsightArticlePage({locale}: {locale: string}) {
  const t = await getTranslations('insight');
  const content = getInsightArticleContent(locale);

  return (
    <>
      <section className="bg-surface-blush pb-12 pt-7 sm:pb-16 sm:pt-10">
        <Container>
          <nav aria-label={t('breadcrumb')} className="mb-7 flex flex-wrap items-center gap-2 text-xs text-content-subtle sm:text-sm"><Link href="/insight" className="font-medium text-primary">Insight</Link><span>›</span><Link href="/insight" className="font-medium text-primary">{insightArticle.category}</Link><span>›</span><span className="line-clamp-1">{content.title}</span></nav>
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-primary px-3 py-1 text-xs text-primary">{insightArticle.category}</span><span className="rounded-full border border-palette-grey-light bg-white px-3 py-1 text-xs text-[#5f5c60]">{insightArticle.readTime}</span></div>
          <h1 className="mt-6 max-w-5xl font-heading text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-5xl">{content.title}</h1>
          <p className="mt-5 max-w-4xl text-lg leading-7 text-content">{content.description}</p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-full bg-primary text-lg font-semibold text-white">B</span><div><p className="text-sm font-semibold text-content-strong">{insightArticle.author}</p><p className="mt-0.5 text-xs text-content-subtle">{content.published}</p></div></div>
            <div className="flex flex-wrap items-center gap-2"><InsightShareLinks title={content.title} description={content.description} articlePath={`/${locale}${insightArticlePath}`} /><InsightShareDialog title={content.title} description={content.description} articlePath={`/${locale}${insightArticlePath}`} /></div>
          </div>
          <div className="mt-9"><InsightArticleHero snapshot={content.snapshot} /></div>
        </Container>
      </section>

      <section className="pb-16 pt-5 sm:pb-20 sm:pt-8">
        <Container>
          {/* Phones and tablets: a share bar that stays under the navbar while the article scrolls. */}
          <div className="sticky top-[73px] z-20 -mx-4 mb-6 flex items-center gap-3 overflow-x-auto border-b border-palette-grey-light bg-white/90 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:hidden">
            <p className="shrink-0 text-[10px] font-semibold uppercase tracking-wide text-content-faint">{t('share')}</p>
            <InsightShareLinks title={content.title} description={content.description} articlePath={`/${locale}${insightArticlePath}`} />
          </div>
          <div className="grid gap-8 lg:grid-cols-[64px_minmax(0,1fr)_320px] lg:gap-8 xl:grid-cols-[72px_minmax(0,1fr)_350px]">
            {/* Desktop: the label and the buttons float together beside the article. */}
            <aside className="hidden lg:block"><div className="sticky top-28 flex flex-col items-center"><p className="mb-3 text-center text-[10px] font-semibold uppercase tracking-wide text-content-faint">{t('share')}</p><InsightShareLinks title={content.title} description={content.description} articlePath={`/${locale}${insightArticlePath}`} vertical /></div></aside>
            <article className="min-w-0">
              <p className="text-lg leading-8 text-content-strong sm:text-xl sm:leading-8">{content.lead}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">{content.stats.map((stat) => <div key={stat.label} className="rounded-[20px] bg-surface-muted px-5 py-5"><strong className="font-heading text-3xl font-semibold text-primary">{stat.value}</strong><p className="mt-1 text-xs text-content-muted">{stat.label}</p></div>)}</div>
              <div className="mt-9 space-y-9">
                {content.sections.map((section) => <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#211f22] sm:text-3xl">{section.title}</h2>
                  {'paragraphs' in section && section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-7 text-content">{paragraph}</p>)}
                  {'quote' in section && <blockquote className="mt-6 border-l-4 border-primary py-1 pl-5"><p className="font-heading text-lg font-medium leading-7 text-content-strong sm:text-xl">{section.quote}</p><cite className="mt-3 block text-sm not-italic text-primary">{insightArticle.author}</cite></blockquote>}
                  {'bullets' in section && <ul className="mt-5 space-y-4">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-base leading-7 text-content"><span className="mt-3 size-2 shrink-0 rounded-full bg-primary" />{bullet}</li>)}</ul>}
                  {'platformSentiment' in section && <InsightPlatformSentiment data={section.platformSentiment} />}
                </section>)}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-content-muted">{t('tags')}{insightArticle.tags.map((tag) => <span key={tag} className="rounded-full bg-palette-red-light px-3 py-1.5 text-primary">{tag}</span>)}</div>
            </article>
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <InsightArticleToc sections={content.sections} />
              <div className="rounded-[22px] bg-primary p-6 text-white"><h2 className="font-heading text-xl font-semibold">{content.sidebarCta.title}</h2><p className="mt-3 text-sm leading-5 text-white/75">{content.sidebarCta.description}</p><Button asChild variant="light" className="mt-5"><Link href="/trial-submission">{t('requestDemo')} <ArrowRight aria-hidden="true" /></Link></Button></div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-surface-muted py-14 sm:py-16">
        <Container><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 className="font-heading text-2xl font-bold sm:text-3xl">{t('relatedTitle')}</h2><Button asChild><Link href="/insight">{t('viewAll')} <ArrowRight aria-hidden="true" /></Link></Button></div><div className="grid gap-5 md:grid-cols-3">{insightArticle.related.map((item, index) => <InsightArticleCard key={item.title} article={item} index={index} href={insightArticlePath} />)}</div></Container>
      </section>
    </>
  );
}
