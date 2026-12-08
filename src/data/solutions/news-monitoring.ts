import type {Solution} from '@/types/solution';
import {defaultSolutionDetails} from './shared-content';

export const newsMonitoring: Solution = {
  slug: 'news-monitoring',
  icon: 'newspaper',
  content: {
    en: {
      title: 'News Monitoring',
      heroTitle: 'News Monitoring Solutions Designed for PR and Communications Experts',
      description: 'Track coverage of your brand, competitors, and industry across print, online, radio, and TV.',
      sectionTitle: 'From Headlines to Insights, See How Media Frames Your Brand',
      cardTitle: 'From Thousands of Articles to One Clear Report',
      cardDescription: 'We collect the coverage that matches your keywords. AI-driven speed meets human expertise for quality assurance, and the results become reports and intuitive dashboards.',
      products: [
        {title: 'Bino Premium', href: '/product/bino-premium', description: 'Comprehensive insights into traditional and modern media, with real-time updates and personalized notifications for critical events.', label: 'Your ultimate news tracker', image: '/images/products/solution-bino-premium.webp', imageAlt: 'Bino Premium media monitoring dashboard preview'},
        {title: 'Newstensity', href: '/product/newstensity', description: 'Combine news and social media monitoring in one dashboard and compare social buzz with traditional coverage.', label: 'Affordable media insights', image: '/images/products/solution-newstensity.webp', imageAlt: 'Newstensity media monitoring dashboard preview'},
      ],
      bannerTitle: 'Know What the Media Says About Your Brand, Every Day',
      bannerDescription: 'Monitor news coverage across print, online, radio, and TV with AI-driven speed and human quality assurance.',
      details: defaultSolutionDetails,
    },
  },
};
