'use client';

import {useMemo, useState} from 'react';
import {InsightArticleCard} from './insight-article-card';
import {Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious} from '@/components/ui/pagination';

type InsightArticle = {
  category: string;
  date: string;
  readTime: string;
  title: string;
  description: string;
  mentions: string;
};

const PAGE_SIZE = 3;

export function InsightExplorer({articles, detailHref, locale, query, page, onPageChange}: {articles: readonly InsightArticle[]; detailHref: string; locale: string; query: string; page: number; onPageChange: (page: number) => void}) {
  const id = locale === 'id';
  const [category, setCategory] = useState('All');
  const [order, setOrder] = useState<'newest' | 'oldest'>('newest');
  const categories = useMemo(() => ['All', ...new Set(articles.map(({category: itemCategory}) => itemCategory))], [articles]);
  const filteredArticles = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return articles
      .filter((article) => category === 'All' || article.category === category)
      .filter((article) => !normalizedQuery || `${article.title} ${article.category} ${article.description}`.toLocaleLowerCase().includes(normalizedQuery))
      .toSorted((a, b) => {
        const difference = new Date(a.date).getTime() - new Date(b.date).getTime();
        return order === 'newest' ? -difference : difference;
      });
  }, [articles, category, order, query]);
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const visibleArticles = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const start = filteredArticles.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, filteredArticles.length);

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    onPageChange(1);
  }

  return (
    <section id="all-insights" className="bg-[#f6f6f7] py-16 sm:py-20">
      <div className="site-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">{id ? 'Jelajahi semua analisis' : 'Explore all analyses'}</h2>
            <p className="mt-2 text-sm text-[#777]">{id ? `${filteredArticles.length} laporan dalam topik pilihan.` : `${filteredArticles.length} reports across the selected topics.`}</p>
          </div>
          <label className="rounded-xl border border-[#e6e6e7] bg-white px-4 py-2 text-sm text-[#888]">
            {id ? 'Urutkan:' : 'Sort by:'}
            <select value={order} onChange={(event) => {setOrder(event.target.value as 'newest' | 'oldest'); onPageChange(1);}} className="ml-2 bg-transparent font-semibold text-[#262326] outline-none">
              <option value="newest">{id ? 'Terbaru' : 'Latest'}</option>
              <option value="oldest">{id ? 'Terlama' : 'Oldest'}</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map((item) => {
            const active = category === item;
            const label = id && item === 'All' ? 'Semua' : item;
            const count = item === 'All' ? articles.length : articles.filter((article) => article.category === item).length;
            return <button key={item} type="button" aria-pressed={active} onClick={() => selectCategory(item)} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition-colors ${active ? 'border-primary bg-primary text-white' : 'border-[#e7e7e8] bg-white text-[#333] hover:border-primary/40'}`}>
              {label}<span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${active ? 'bg-white/20' : 'bg-[#f2f2f3] text-[#888]'}`}>{count}</span>
            </button>;
          })}
        </div>

        {visibleArticles.length ? <div className="mt-6 grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleArticles.map((article, index) => <InsightArticleCard key={`${article.title}-${article.date}`} article={article} index={index} href={detailHref} locale={locale} />)}</div> : <p className="mt-6 rounded-2xl border border-dashed border-[#ccc] p-8 text-center text-sm text-[#777]">{id ? 'Tidak ada analisis yang cocok.' : 'No analyses match your search.'}</p>}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 text-sm text-[#777]">
          <span>{id ? `Menampilkan ${start}–${end} dari ${filteredArticles.length} analisis` : `Showing ${start}–${end} of ${filteredArticles.length} analyses`}</span>
          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#all-insights" onClick={(event) => {event.preventDefault(); onPageChange(Math.max(1, page - 1));}} disabled={page === 1} /></PaginationItem>
              {Array.from({length: totalPages}, (_, index) => index + 1).map((pageNumber) => <PaginationItem key={pageNumber}><PaginationLink href="#all-insights" isActive={pageNumber === page} onClick={(event) => {event.preventDefault(); onPageChange(pageNumber);}}>{pageNumber}</PaginationLink></PaginationItem>)}
              <PaginationItem><PaginationNext href="#all-insights" onClick={(event) => {event.preventDefault(); onPageChange(Math.min(totalPages, page + 1));}} disabled={page === totalPages} /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </section>
  );
}
