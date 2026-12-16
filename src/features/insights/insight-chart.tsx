import {useLocale, useTranslations} from 'next-intl';
import {getInsightArticleMeta, insightArticle} from '@/data/insights';

type InsightChartProps = {
  peakLabel: string;
  ariaLabel: string;
};

/** Mention-volume chart for the featured insight; numbers come from `insightArticle`. */
export function InsightChart({peakLabel, ariaLabel}: InsightChartProps) {
  const t = useTranslations('insight');
  const meta = getInsightArticleMeta(useLocale());
  const values: readonly number[] = insightArticle.chart;
  const points = values.map((value, index) => `${(index / (values.length - 1)) * 1000},${340 - value * 3.8}`).join(' ');
  const peakIndex = values.indexOf(Math.max(...values));
  const peakX = (peakIndex / (values.length - 1)) * 1000;
  const peakY = 340 - values[peakIndex] * 3.8;

  return (
    <div
      className="relative aspect-[1.65/1] overflow-hidden rounded-3xl bg-[#8f2028] sm:aspect-[2.25/1] sm:rounded-[30px]"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(115deg,#b3222a,#5b171d)',
        backgroundSize: '72px 72px,72px 72px,cover',
      }}
    >
      <span className="absolute left-5 top-6 z-10 rounded-lg bg-palette-grey-normal px-3 py-2 text-xs font-semibold text-white sm:left-8 sm:top-8">{insightArticle.hashtag}</span>
      <div className="absolute left-1/2 top-[15%] z-10 -translate-x-1/2 rounded-xl bg-white px-3 py-2 shadow-lg sm:left-[54%] sm:top-[13%] sm:translate-x-0 sm:px-4">
        <p className="text-xs font-semibold text-content-strong">{peakLabel}</p>
        <p className="mt-0.5 text-[10px] text-content-muted">{t('peakPerDay', {value: meta.peakPerDay})}</p>
      </div>
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" className="absolute inset-0 size-full" role="img" aria-label={ariaLabel}>
        <polyline points={points} fill="none" stroke="#f1bdc0" strokeWidth="4" vectorEffect="non-scaling-stroke" />
        <circle cx={peakX} cy={peakY} r="8" fill="#fff" stroke="#b3222a" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute bottom-[13%] right-[7%] z-10 rounded-2xl bg-white px-4 py-3 text-content-strong shadow-xl sm:bottom-[12%] sm:right-[7%] sm:px-5 sm:py-4">
        <p className="text-[10px] text-content-subtle">{t('totalMentions')}</p>
        <strong className="mt-1 block text-2xl leading-none">{meta.mentions}</strong>
        <p className="mt-2 text-[10px] font-semibold text-primary">{t('vsLastWeek', {growth: insightArticle.growth})}</p>
      </div>
    </div>
  );
}
