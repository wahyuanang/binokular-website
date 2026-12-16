import {useLocale, useTranslations} from 'next-intl';
import {getInsightArticleMeta, insightArticle} from '@/data/insights';

type InsightArticleHeroProps = {
  snapshot: {ariaLabel: string; eyebrow: string; headline: string; period: string};
};

export function InsightArticleHero({snapshot}: InsightArticleHeroProps) {
  const t = useTranslations('insight');
  const meta = getInsightArticleMeta(useLocale());

  return (
    <div
      role="img"
      aria-label={snapshot.ariaLabel}
      className="relative isolate flex aspect-[1.65/1] items-end overflow-hidden rounded-[24px] bg-[#8f2028] p-5 text-white sm:aspect-[2.45/1] sm:rounded-[30px] sm:p-8"
      style={{backgroundImage: 'linear-gradient(rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.055) 1px,transparent 1px),linear-gradient(115deg,#b3222a,#5b171d)', backgroundSize: '72px 72px,72px 72px,cover'}}
    >
      <span className="absolute left-5 top-5 rounded-lg bg-palette-grey-normal px-3 py-2 text-xs font-semibold sm:left-8 sm:top-8">{insightArticle.hashtag}</span>
      <div className="relative z-10 max-w-[58%] pb-1 sm:max-w-[62%]">
        <p className="text-xs font-medium text-white/65">{snapshot.eyebrow}</p>
        <p className="mt-2 font-heading text-lg font-semibold leading-tight sm:text-2xl">{snapshot.headline}</p>
        <p className="mt-2 text-[10px] text-white/65 sm:text-xs">{snapshot.period}</p>
      </div>
      <div className="absolute bottom-5 right-5 z-10 w-[38%] rounded-2xl bg-white p-3 text-content-strong shadow-xl sm:bottom-8 sm:right-8 sm:w-[28%] sm:p-5">
        <p className="text-[10px] text-content-subtle sm:text-xs">{t('totalMentions')}</p>
        <strong className="mt-1 block font-heading text-2xl leading-none sm:text-4xl">{meta.mentions}</strong>
        <p className="mt-2 text-[9px] font-semibold text-primary sm:text-xs">{t('vsLastWeek', {growth: insightArticle.growth})}</p>
      </div>
    </div>
  );
}
