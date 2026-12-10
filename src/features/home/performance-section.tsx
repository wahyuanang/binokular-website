import {getTranslations} from 'next-intl/server';
import {Container} from '@/components/layout/container';
import {PerformancePanel} from './performance-panel';

export async function PerformanceSection() {
  const t = await getTranslations('home.performance');
  const copy = {
    newsTitle: t('newsTitle'),
    mediaTitle: t('socialTitle'),
    newsOption: t('newsOption'),
    mediaOption: t('mediaOption'),
    filterLabel: t('filterLabel'),
    topicLabel: t('topicLabel'),
    newsTopics: ['newsPolitics', 'newsEconomy', 'newsTechnology', 'newsPublicPolicy'].map((key) => ({value: key, label: t(`topics.${key}`)})),
    mediaTopics: ['mediaBrand', 'mediaCampaign', 'mediaAudience', 'mediaCompetitor'].map((key) => ({value: key, label: t(`topics.${key}`)})),
    newsChart: t('newsChart'),
    mediaChart: t('socialChart'),
    wordCloud: t('wordCloud'),
    networkChart: t('networkChart'),
    positive: t('positive'),
    neutral: t('neutral'),
    negative: t('negative'),
    summaryTitle: t('summaryTitle'),
    newsSummary: t('newsSummary'),
    mediaSummary: t('socialSummary'),
    topicSummaries: Object.fromEntries(
      ['newsPolitics', 'newsEconomy', 'newsTechnology', 'newsPublicPolicy', 'mediaBrand', 'mediaCampaign', 'mediaAudience', 'mediaCompetitor']
        .map((key) => [key, t(`summaries.${key}`)]),
    ),
    eyebrow: t('eyebrow'),
    sectionTitle: t('sectionTitle'),
    description: t('description'),
  };

  return (
    <section id="performance" className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto mb-9 max-w-3xl text-center">
          <p className="mx-auto w-fit rounded-full border border-[#d0d0d1] bg-white px-3 py-1.5 text-xs font-medium text-primary">{copy.eyebrow}</p>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{copy.sectionTitle}</h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground sm:text-lg">{copy.description}</p>
        </div>
        <PerformancePanel copy={copy} />
      </Container>
    </section>
  );
}
