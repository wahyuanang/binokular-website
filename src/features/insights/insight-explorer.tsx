'use client';

import {useMemo, useState} from 'react';
import {useTranslations} from 'next-intl';
import {Search} from 'lucide-react';
import {Input} from '@/components/ui/input';
import {Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious} from '@/components/ui/pagination';
import type {InsightListingArticle} from '@/data/insights';
import {InsightArticleCard} from './insight-article-card';

const PAGE_SIZE = 3;
const ALL = 'all';

type InsightExplorerProps = {
  articles: readonly InsightListingArticle[];
  detailHref: string;
};

export function InsightExplorer({articles, detailHref}: InsightExplorerProps) {
  const t = useTranslations('insight');
  const [category, setCategory] = useState<string>(ALL);
  const [query, setQuery] = useState('');
  const [order, setOrder] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);
  const categories = useMemo(() => [ALL, ...new Set(articles.map((article) => article.category))], [articles]);
  const filteredArticles = useMemo(() => {
    return articles
      .filter((article) => `${article.title} ${article.category} ${article.description}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
      .filter((article) => category === ALL || article.category === category)
      .toSorted((a, b) => {
        const difference = new Date(a.date).getTime() - new Date(b.date).getTime();
        return order === 'newest' ? -difference : difference;
      });
  }, [articles, category, order, query]);
  const total = filteredArticles.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const visibleArticles = filteredArticles.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const start = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const end = Math.min(page * PAGE_SIZE, total);

  function selectCategory(nextCategory: string) {
    setCategory(nextCategory);
    setPage(1);
  }

  return (
    <section id="all-insights" className="bg-surface-muted py-16 sm:py-20">
      <div className="site-container">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">{t('exploreTitle')}</h2>
            <p className="mt-2 text-sm text-content-muted">{t('reportCount', {count: total})}</p>
          </div>
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-content-subtle" aria-hidden="true" />
            <Input
              type="search"
              aria-label={t('searchLabel')}
              placeholder={t('searchPlaceholder')}
              value={query}
              onChange={(event) => {setQuery(event.target.value); setPage(1);}}
              className="h-11 rounded-xl border-palette-grey-light bg-white pl-10 shadow-sm"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 sm:w-auto sm:flex-1">
            {categories.map((item) => {
              const active = category === item;
              const count = item === ALL ? articles.length : articles.filter((article) => article.category === item).length;
              return (
                <button key={item} type="button" aria-pressed={active} onClick={() => selectCategory(item)} className={`shrink-0 rounded-full border px-4 py-2.5 text-sm transition-colors ${active ? 'border-primary bg-primary text-white' : 'border-palette-grey-light bg-white text-[#333] hover:border-primary/40'}`}>
                  {item === ALL ? t('allCategories') : item}<span className={`ml-2 rounded-full px-2 py-0.5 text-xs ${active ? 'bg-white/20' : 'bg-surface-muted text-content-subtle'}`}>{count}</span>
                </button>
              );
            })}
          </div>
          <label className="shrink-0 rounded-xl border border-palette-grey-light bg-white px-4 py-2 text-sm text-content-subtle">
            {t('sortBy')}
            <select value={order} onChange={(event) => {setOrder(event.target.value as 'newest' | 'oldest'); setPage(1);}} className="ml-2 bg-transparent font-semibold text-content-strong outline-none">
              <option value="newest">{t('latest')}</option>
              <option value="oldest">{t('oldest')}</option>
            </select>
          </label>
        </div>

        {visibleArticles.length ? (
          <div className="mt-6 grid auto-rows-fr gap-5 md:grid-cols-2 lg:grid-cols-3">{visibleArticles.map((article, index) => <InsightArticleCard key={`${article.title}-${article.date}`} article={article} index={index} href={detailHref} />)}</div>
        ) : (
          <p className="mt-6 rounded-2xl border border-dashed border-[#ccc] p-8 text-center text-sm text-content-muted">{t('noResults')}</p>
        )}

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 text-sm text-content-muted">
          <span>{t('showing', {start, end, total})}</span>
          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#all-insights" onClick={(event) => {event.preventDefault(); setPage(Math.max(1, page - 1));}} disabled={page === 1} /></PaginationItem>
              {Array.from({length: totalPages}, (_, index) => index + 1).map((pageNumber) => <PaginationItem key={pageNumber}><PaginationLink href="#all-insights" isActive={pageNumber === page} onClick={(event) => {event.preventDefault(); setPage(pageNumber);}}>{pageNumber}</PaginationLink></PaginationItem>)}
              <PaginationItem><PaginationNext href="#all-insights" onClick={(event) => {event.preventDefault(); setPage(Math.min(totalPages, page + 1));}} disabled={page === totalPages} /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </div>
    </section>
  );
}
