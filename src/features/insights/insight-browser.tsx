'use client';

import {useState, type ReactNode} from 'react';
import {Search} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import type {InsightListingArticle} from '@/data/insights';
import {InsightExplorer} from './insight-explorer';

type InsightBrowserProps = {
  /** Server-rendered heading block shown above the search bar. */
  intro: ReactNode;
  /** Server-rendered section between the search hero and the article explorer. */
  featured: ReactNode;
  trendingTags: readonly string[];
  articles: readonly InsightListingArticle[];
  detailHref: string;
};

/** Owns the search query and page shared by the hero search bar and the explorer grid. */
export function InsightBrowser({intro, featured, trendingTags, articles, detailHref}: InsightBrowserProps) {
  const t = useTranslations('insight');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  function search(value: string) {
    setQuery(value);
    setPage(1);
  }

  return (
    <>
      <section className="bg-surface-blush pb-16 pt-12 sm:pb-20 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            {intro}
            <form onSubmit={(event) => {event.preventDefault(); document.getElementById('all-insights')?.scrollIntoView({behavior: 'smooth'});}} className="mx-auto mt-8 flex max-w-3xl rounded-2xl border border-palette-grey-light bg-white p-2 shadow-[0_16px_35px_-24px_rgba(33,19,20,.4)]">
              <label className="flex min-w-0 flex-1 items-center gap-3 px-3 text-content-faint">
                <Search className="size-5 shrink-0" aria-hidden="true" />
                <span className="sr-only">{t('searchLabel')}</span>
                <input value={query} onChange={(event) => search(event.target.value)} placeholder={t('searchPlaceholder')} className="h-10 min-w-0 flex-1 bg-transparent text-sm text-heading outline-none placeholder:text-content-faint" />
              </label>
              <Button type="submit" size="md">{t('search')}</Button>
            </form>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm text-content">
              <span className="mr-1">{t('trending')}</span>
              {trendingTags.map((tag) => <button key={tag} type="button" onClick={() => search(tag.replace(/^#/, ''))} className="rounded-full border border-palette-grey-light bg-white px-3 py-1.5 text-xs text-[#353236] hover:border-primary/50">{tag}</button>)}
            </div>
          </div>
        </Container>
      </section>

      {featured}

      <InsightExplorer articles={articles} detailHref={detailHref} query={query} page={page} onPageChange={setPage} />
    </>
  );
}
