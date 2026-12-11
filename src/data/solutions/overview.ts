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
  id: {
    metadataTitle: 'Solusi | Binokular',
    metadataDescription: 'Jelajahi solusi Binokular untuk pemantauan berita, pemantauan media sosial, dan riset digital.',
    eyebrow: 'Solusi',
    title: 'Ambil keputusan lebih baik dengan intelijen media',
    description: 'Pantau berita dan percakapan yang penting, lalu temukan hal yang perlu ditindaklanjuti.',
    linkLabel: 'Jelajahi solusi',
    cards: [
      {title: 'Pemantauan Berita', description: 'Pantau pemberitaan di media cetak, daring, radio, dan televisi, lalu susun menjadi laporan yang jelas.', href: '/solutions/news-monitoring', icon: 'newspaper'},
      {title: 'Pemantauan Media Sosial', description: 'Pahami percakapan, sentimen audiens, dan topik yang mulai berkembang di berbagai platform sosial.', href: '/solutions/social-media-monitoring', icon: 'globe'},
      {title: 'Riset Digital', description: 'Telusuri data media yang tepercaya dan temukan konteks di balik tren serta percakapan publik.', href: '/solutions/digital-research', icon: 'chart'},
    ],
  },
};
