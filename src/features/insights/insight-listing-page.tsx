import {getInsightListingContent, insightArticlePath, insightListingArticles, insightTrendingTags} from '@/data/insights';
import {InsightBrowser} from './insight-browser';
import {InsightCtaSection} from './insight-cta-section';
import {InsightFeaturedSection} from './insight-featured-section';

export function InsightListingPage({locale}: {locale: string}) {
  const content = getInsightListingContent(locale);
  const [firstLine, secondLine] = content.titleLines;

  const intro = (
    <>
      <span className="inline-flex rounded-full border border-[#ded9d9] px-4 py-1.5 text-xs font-medium uppercase text-primary">{content.eyebrow}</span>
      <h1 className="mx-auto mt-7 max-w-3xl font-heading text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">{firstLine}<br />{secondLine}</h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-content sm:text-lg">{content.description}</p>
    </>
  );

  return (
    <>
      <InsightBrowser intro={intro} featured={<InsightFeaturedSection locale={locale} />} trendingTags={insightTrendingTags} articles={insightListingArticles} detailHref={insightArticlePath} />
      <InsightCtaSection title={content.cta.title} description={content.cta.description} />
    </>
  );
}
