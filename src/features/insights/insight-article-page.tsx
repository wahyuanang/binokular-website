import {ArrowRight} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {ShareAnalysisDialog} from '@/components/sections/share-analysis-dialog';
import {insightArticle} from '@/data/insights';
import {InsightArticleCard} from './insight-article-card';
import {InsightArticleHero} from './insight-article-hero';
import {InsightShareLinks} from './insight-share-links';
import {InsightArticleToc} from './insight-article-toc';

const stats = [
  {value: '18,240', label: 'mentions in 7 days'},
  {value: '62%', label: 'negative sentiment'},
  {value: '3.4×', label: 'volume vs. last week'},
];

export function InsightArticlePage({locale}: {locale: string}) {
  const id = locale === 'id';
  const content = insightArticle.content[id ? 'id' : 'en'];
  const articleUrl = `/insight/${insightArticle.year}/${insightArticle.month}/${insightArticle.day}/${insightArticle.slug}`;
  const share = <ShareAnalysisDialog title={content.title} description={content.description} category={insightArticle.category} date={insightArticle.date} mentions={insightArticle.mentions} articlePath={`/${locale}${articleUrl}`} locale={locale} triggerLabel={id ? 'Bagikan' : 'Share'} />;

  return (
    <>
      <section className="bg-[#fffafa] pb-12 pt-7 sm:pb-16 sm:pt-10">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-7 flex flex-wrap items-center gap-2 text-xs text-[#8a878a] sm:text-sm"><Link href="/insight" className="font-medium text-primary">Insight</Link><span>›</span><Link href="/insight" className="font-medium text-primary">{insightArticle.category}</Link><span>›</span><span className="line-clamp-1">{content.title}</span></nav>
          <div className="flex flex-wrap items-center gap-2"><span className="rounded-full border border-primary px-3 py-1 text-xs text-primary">{insightArticle.category}</span><span className="rounded-full border border-[#e8e6e6] bg-white px-3 py-1 text-xs text-[#5f5c60]">{insightArticle.readTime}</span></div>
          <h1 className="mt-6 max-w-5xl font-heading text-4xl font-bold leading-tight tracking-tight text-[#211314] sm:text-5xl lg:text-6xl">{content.title}</h1>
          <p className="mt-5 max-w-4xl text-base leading-7 text-[#686568] sm:text-lg">{content.description}</p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3"><span className="grid size-12 place-items-center rounded-full bg-primary text-lg font-semibold text-white">B</span><div><p className="text-sm font-semibold text-[#262326]">Binokular Analyst Team</p><p className="mt-0.5 text-xs text-[#888]">{id ? 'Terbit 20 Nov 2026 · Diperbarui 21 Nov 2026' : 'Published Nov 20, 2026 · Updated Nov 21, 2026'}</p></div></div>
            <div className="flex flex-wrap items-center gap-2"><InsightShareLinks title={content.title} locale={locale} />{share}</div>
          </div>
          <div className="mt-9"><InsightArticleHero locale={locale} /></div>
        </Container>
      </section>

      <section className="pb-16 pt-5 sm:pb-20 sm:pt-8">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[64px_minmax(0,1fr)_320px] lg:gap-8 xl:grid-cols-[72px_minmax(0,1fr)_350px]">
            <aside className="hidden lg:block"><p className="mb-3 text-[10px] font-semibold uppercase tracking-wide text-[#999]">{id ? 'Bagikan' : 'Share'}</p><div className="sticky top-24 flex flex-col gap-2"><InsightShareLinks title={content.title} locale={locale} vertical /></div></aside>
            <article className="min-w-0">
              <p className="text-lg leading-8 text-[#29272a] sm:text-xl sm:leading-8">{content.lead}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-3">{stats.map((stat) => <div key={stat.label} className="rounded-[20px] bg-[#f6f6f7] px-5 py-5"><strong className="font-heading text-3xl font-semibold text-primary">{stat.value}</strong><p className="mt-1 text-xs text-[#777]">{id ? ({'mentions in 7 days': 'penyebutan dalam 7 hari', 'negative sentiment': 'sentimen negatif', 'volume vs. last week': 'volume dibanding pekan lalu'} as Record<string,string>)[stat.label] : stat.label}</p></div>)}</div>
              <div className="mt-9 space-y-9">
                {content.sections.map((section) => <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#211f22] sm:text-3xl">{section.title}</h2>
                  {'paragraphs' in section && section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-7 text-[#686568]">{paragraph}</p>)}
                  {'quote' in section && <blockquote className="mt-6 border-l-4 border-primary py-1 pl-5"><p className="font-heading text-lg font-medium leading-7 text-[#282629] sm:text-xl">{section.quote}</p><cite className="mt-3 block text-sm not-italic text-primary">Binokular Analyst Team</cite></blockquote>}
                  {'bullets' in section && <ul className="mt-5 space-y-4">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-base leading-7 text-[#686568]"><span className="mt-3 size-2 shrink-0 rounded-full bg-primary" />{bullet}</li>)}</ul>}
                  {section.id === 'trust-gap' && <div className="mt-7 rounded-[20px] border border-[#e8e7e8] bg-white p-5 sm:p-7"><div className="mb-5 flex items-center justify-between gap-3"><h3 className="font-semibold">{id ? 'Sentimen negatif per platform' : 'Negative sentiment by platform'}</h3><span className="text-[10px] text-[#aaa]">Illustrative data</span></div>{[['X (Twitter)', 71], ['TikTok', 66], ['Instagram', 54], [id ? 'Berita online' : 'Online news', 38]].map(([name, value]) => <div key={name} className="mb-4 grid grid-cols-[100px_1fr_36px] items-center gap-3 text-xs last:mb-0"><span className="text-[#777]">{name}</span><span className="h-2 overflow-hidden rounded-full bg-[#f4dfe1]"><i className="block h-full rounded-full bg-primary" style={{width: `${value}%`}} /></span><b>{value}%</b></div>)}</div>}
                </section>)}
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-[#777]">{id ? 'Tag:' : 'Tags:'}{['#AssetForfeitureLaw', '#DPR', 'Public Trust', 'Sentiment'].map((tag) => <span key={tag} className="rounded-full bg-[#f9e7e8] px-3 py-1.5 text-primary">{tag}</span>)}</div>
            </article>
            <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
              <InsightArticleToc sections={content.sections} locale={locale} />
              <div className="rounded-[22px] bg-primary p-6 text-white"><h2 className="font-heading text-xl font-semibold">{id ? 'Pantau isu ini untuk brand Anda' : 'Monitor this issue for your brand'}</h2><p className="mt-3 text-sm leading-5 text-white/75">{id ? 'Lihat bagaimana percakapan tentang organisasi Anda berkembang secara real-time.' : 'See how the conversation around your organization moves, in real time, with the tools behind this analysis.'}</p><Button asChild variant="light" className="mt-5"><Link href="/trial-submission">{id ? 'Minta Demo' : 'Request a Demo'} <ArrowRight aria-hidden="true" /></Link></Button></div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-[#f6f6f7] py-14 sm:py-16">
        <Container><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><h2 className="font-heading text-2xl font-bold sm:text-3xl">{id ? 'Analisis terkait' : 'Related analyses'}</h2><Button asChild><Link href="/insight">{id ? 'Lihat Semua Insight' : 'View All Insights'} <ArrowRight aria-hidden="true" /></Link></Button></div><div className="grid gap-5 md:grid-cols-3">{insightArticle.related.map((item, index) => <InsightArticleCard key={item.title} article={{...item, mentions: ['24.7K mentions', '31.5K mentions', '12.1K mentions'][index]}} index={index} href={articleUrl} />)}</div></Container>
      </section>
    </>
  );
}
