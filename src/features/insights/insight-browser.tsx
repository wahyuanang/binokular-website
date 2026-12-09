'use client';

import type {ReactNode} from 'react';
import {Container} from '@/components/layout/container';
import type {InsightListingArticle} from '@/data/insights';
import {InsightExplorer} from './insight-explorer';

type InsightBrowserProps = {
  /** Server-rendered heading block shown above the article content. */
  intro: ReactNode;
  /** Server-rendered featured articles section. */
  featured: ReactNode;
  articles: readonly InsightListingArticle[];
  detailHref: string;
};

/** Renders the insight intro, featured content, and article explorer. */
export function InsightBrowser({intro, featured, articles, detailHref}: InsightBrowserProps) {
  return (
    <>
      <section className="bg-surface-blush pb-10 pt-12 sm:pb-14 sm:pt-16">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            {intro}
          </div>
        </Container>
      </section>

      {featured}

      <InsightExplorer articles={articles} detailHref={detailHref} />
    </>
  );
}
