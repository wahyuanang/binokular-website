'use client';

import {useState} from 'react';
import {ArrowRight, Search} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import {featuredInsightSlug, insightArticle, insightListingArticles} from '@/data/insights';
import {InsightChart} from './insight-chart';
import {InsightExplorer} from './insight-explorer';

export function InsightListingPage({locale}: {locale: string}) {
  const id = locale === 'id';
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const article = insightArticle.content[id ? 'id' : 'en'];
  const detailHref = `/insight/${insightArticle.year}/${insightArticle.month}/${insightArticle.day}/${featuredInsightSlug}`;

  return (
    <>
      <section className="bg-[#fffafa] pb-16 pt-12 sm:pb-20 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex rounded-full border border-[#ded9d9] px-4 py-1.5 text-xs font-medium uppercase text-primary">{id ? 'INSIGHT & ANALISIS' : 'INSIGHT & ANALYSIS'}</span>
            <h1 className="mx-auto mt-7 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight text-[#211314] sm:text-5xl lg:text-6xl">{id ? <>Lebih dari sekadar berita,<br />menuju data</> : <>Beyond the headlines,<br />into the data</>}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#686568] sm:text-lg">{id ? 'Analisis berbasis data dari tim Binokular tentang isu, brand, dan tokoh publik yang membentuk percakapan di Indonesia.' : 'Data-driven analysis from the Binokular team on the issues, brands, and public figures shaping Indonesia’s news and social media.'}</p>
            <form onSubmit={(event) => {event.preventDefault(); document.getElementById('all-insights')?.scrollIntoView({behavior: 'smooth'});}} className="mx-auto mt-8 flex max-w-3xl rounded-2xl border border-[#ece9e9] bg-white p-2 shadow-[0_16px_35px_-24px_rgba(33,19,20,.4)]">
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3 text-[#999]"><Search className="size-5 shrink-0" aria-hidden="true" /><span className="sr-only">{id ? 'Cari insight' : 'Search insights'}</span><input value={query} onChange={(event) => {setQuery(event.target.value); setPage(1);}} placeholder={id ? 'Cari topik, brand, atau tokoh publik…' : 'Search topics, brands, or public figures…'} className="h-10 min-w-0 flex-1 bg-transparent text-sm text-[#211314] outline-none placeholder:text-[#999]" /></label>
              <Button type="submit" size="md">{id ? 'Cari' : 'Search'}</Button>
            </form>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-[#69666a]"><span className="mr-1">Trending:</span>{['#AssetForfeitureLaw', '#IndonesiaSadar', 'Downgrade Lifestyle', 'AI Agents'].map((tag) => <button key={tag} type="button" onClick={() => {setQuery(tag.replace(/^#/, '')); setPage(1);}} className="rounded-full border border-[#ece9e9] bg-white px-3 py-1.5 text-xs text-[#353236] hover:border-primary/50">{tag}</button>)}</div>
          </div>
        </Container>
      </section>

      <section className="pb-16 pt-2 sm:pb-20">
        <Container>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><h2 className="font-heading text-2xl font-bold sm:text-3xl">{id ? 'Analisis pilihan' : 'Featured analysis'}</h2><p className="text-sm text-[#929095]">{id ? 'Diperbarui 28 Nov 2026 · Analisis baru setiap Jumat' : 'Updated Nov 28, 2026 · New analysis every Friday'}</p></div>
          <div className="grid gap-6 lg:grid-cols-[1.7fr_1fr]">
            <article className="rounded-[26px] border border-[#e7e7e8] bg-white p-4 shadow-sm sm:p-5">
              <Link href={detailHref} className="block"><InsightChart /></Link>
              <div className="px-1 pb-1 pt-5 sm:px-2 sm:pt-6">
                <div className="flex flex-wrap items-center gap-2"><span className="inline-flex items-center gap-2 rounded-full bg-[#f9e1e1] px-3 py-1 text-xs font-semibold text-primary"><i className="size-2 rounded-full bg-primary" />NEW</span><span className="rounded-full border border-primary/60 px-3 py-1 text-xs text-primary">Law & Politics</span></div>
                <Link href={detailHref} className="block"><h3 className="mt-4 font-heading text-2xl font-semibold leading-tight text-[#191719] hover:text-primary sm:text-3xl">{article.title}</h3></Link>
                <p className="mt-3 text-sm leading-6 text-[#666] sm:text-base">{article.description}</p>
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4"><div className="flex items-center gap-3 text-xs text-[#888]"><span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-white">B</span><span><b className="block text-[#252326]">Binokular Analyst Team</b>{insightArticle.date} <span className="px-1">·</span> {insightArticle.readTime}</span></div><Button asChild><Link href={detailHref}>{id ? 'Baca Analisis' : 'Read Analysis'} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button></div>
              </div>
            </article>
            <aside className="flex flex-col rounded-[26px] bg-[#171517] p-6 text-white sm:p-8">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#e8b6bb]"><i className="size-2 rounded-full bg-primary" />{id ? 'Sedang tren' : 'Trending now'}</p>
              <h2 className="mt-4 font-heading text-2xl font-semibold">{id ? 'Paling banyak dibaca pekan ini' : 'Most read this week'}</h2>
              <p className="mt-1 text-sm text-white/45">{id ? 'Berdasarkan pembaca · 21–28 Nov 2026' : 'Based on readership · Nov 21–28, 2026'}</p>
              <ol className="mt-5 divide-y divide-white/10">{insightArticle.related.map((item, index) => <li key={item.title} className="flex gap-4 py-4"><span className="font-heading text-xl font-semibold text-[#e8b6bb]">0{index + 1}</span><div><p className="text-[10px] uppercase text-white/40">{item.category}</p><Link href={detailHref} className="mt-1 block text-sm font-semibold leading-5 hover:text-[#e8b6bb]">{item.title}</Link><p className="mt-1 text-xs text-white/45">{item.date} <span className="px-1">·</span> {item.readTime}</p></div></li>)}</ol>
              <Link href="#all-insights" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">{id ? 'Lihat semua tren' : 'See all trending'} <ArrowRight className="size-4" aria-hidden="true" /></Link>
            </aside>
          </div>
        </Container>
      </section>

      <InsightExplorer articles={insightListingArticles} detailHref={detailHref} locale={locale} query={query} page={page} onPageChange={setPage} />

      <section className="py-16 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-[28px] bg-[#171517] px-6 py-14 text-center text-white sm:px-12 sm:py-20" style={{backgroundImage: 'radial-gradient(ellipse at left,rgba(150,25,34,.55),transparent 52%)'}}>
            <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">{id ? 'Ubah percakapan hari ini menjadi langkah Anda berikutnya' : 'Turn today’s conversation into your next decision'}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{id ? 'Pantau isu di balik analisis ini untuk brand Anda, bersama tim yang menyusunnya.' : 'Track the issues behind these analyses for your own brand, with the team that wrote them.'}</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild><Link href="/trial-submission">{id ? 'Minta Demo' : 'Request a Demo'} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button><Button asChild variant="outline-light"><Link href="/trial-submission">{id ? 'Hubungi Sales' : 'Talk to Sales'}</Link></Button></div>
          </div>
        </Container>
      </section>
    </>
  );
}
