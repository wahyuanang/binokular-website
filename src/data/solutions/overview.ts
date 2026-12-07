import type {Locale} from '@/types';
import type {SolutionsOverviewContent} from '@/types/solution';

/** Text of the /solutions overview page. `en` is required; other locales fall back to `en`. */
export const solutionsOverview: {en: SolutionsOverviewContent} & Partial<Record<Exclude<Locale, 'en'>, SolutionsOverviewContent>> = {
  en: {
    metadataTitle: 'Solutions | Binokular',
    metadataDescription: 'Explore Binokular solutions for news monitoring, social media monitoring, and digital research.',
    eyebrow: 'Solutions',
    title: 'Make better decisions with media intelligence',
    description: 'Monitor the stories and conversations that matter, and make the signal easier to act on.',
    linkLabel: 'Explore solution',
    cards: [
      {title: 'News Monitoring', description: 'Track news coverage across print, online, radio, and television, then turn it into clear reports.', href: '/solutions/news-monitoring', icon: 'newspaper'},
      {title: 'Social Media Monitoring', description: 'Understand conversations, audience sentiment, and emerging topics across social platforms.', href: '/solutions/social-media-monitoring', icon: 'globe'},
      {title: 'Digital Research', description: 'Explore reliable media data and uncover the context behind trends and public conversations.', href: '/solutions/digital-research', icon: 'chart'},
    ],
  },
};
