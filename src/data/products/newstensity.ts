import type {Product} from '@/types/product';

export const newstensity: Product = {
  slug: 'newstensity',
  name: 'Newstensity',
  visual: '/images/products/product-newstensity.webp',
  heroGradient: 'linear-gradient(115deg,#2564bd,#143a75)',
  content: {
    en: {
      category: 'AI News Monitoring',
      description: 'Fast, AI-powered news monitoring. Track online, print, TV, and radio coverage in one dashboard, with a service that scales with your needs.',
      coverage: ['Online News', 'Newspapers', 'Magazines', 'Tabloids', 'Television', 'Radio', 'Archive since 2013'],
      hero: {cta: 'Start Monitoring Now', alert: '#YourBrand in headlines', exportLabel: 'Export Report'},
      difference: {
        headline: [{text: 'Generic AI reads text.'}, {text: '', accent: 'Newstensity reads the issue.'}],
        description: 'Newstensity uses AI trained on large news datasets to process headlines, quotes, and media context quickly. Get timely insight without the cost of a full analyst team.',
        metrics: [
          {value: '12,000+', label: 'Online media', detail: 'National, regional, and international news portals.', icon: 'infinity'},
          {value: '185', label: 'Print Sources', detail: '126 newspapers, 54 magazines, and 5 tabloids.', icon: 'grid'},
          {value: '34', label: 'TV & radio channels', detail: 'Electronic media monitored alongside print and online.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Smarter monitoring, lower cost',
        description: 'Staying updated is overwhelming. Newstensity automates news monitoring, so your team spends less time clipping and more time acting on insight.',
        cards: [
          {title: 'Auto-tagged by news-trained AI', description: 'Every article is tagged with rich metadata (sentiment, spokespeople, and quotes), so key voices and tone are captured accurately.', icon: 'trend', tone: 'dark'},
          {title: 'News database since 2013', description: 'Compare periods and spot long-term trends across years of coverage.', icon: 'chart', tags: ['2013', '2020', 'Today']},
          {title: 'Real-time coverage', description: 'New articles land in your dashboard as soon as they are published.', icon: 'live'},
          {title: 'Early warning & ESG', description: 'Catch crisis signals before they peak, and see ESG issues from outside the company.', icon: 'users', tone: 'red'},
          {title: 'Competitor coverage', description: 'See how the media covers your brand next to your competitors.', icon: 'chart'},
          {title: 'Data reports', description: 'Brand reputation, consumer habits, audience preferences, and competitor analysis in one report.', icon: 'file'},
        ],
      },
      process: {
        title: 'From Data to Insight',
        description: 'Newstensity continuously gathers relevant media data and structures it, so you see the story behind the coverage.',
        steps: [
          {title: 'Set your keywords', description: 'Define the brands, competitors, people, or issues to follow across all media.', tags: ['#topic', '@competitor', '#keyword', '"product launch"', '#ceoName'], visual: 'tracking-list'},
          {title: 'Collect & tag', description: 'News-trained AI quickly processes articles from online, print, TV, and radio, tagging sentiment, spokespeople, and quotes.', tags: ['Positive', 'Neutral', 'Negative'], visual: 'ai-processing'},
          {title: 'Measure & visualize', description: 'Dashboards and reports turn monitored coverage into clear metrics your team can review and share. Export reports in PDF, PPT, Excel, or Word.', tags: [], visual: 'export-report'},
        ],
      },
      audience: {
        title: 'Who can use Newstensity?',
        description: 'For corporations, startups, and researchers who need news insight without the heavy price tag. See how each team uses it.',
        imageAlt: 'Newstensity dashboard preview',
        cases: [
          {navTitle: 'Corporate Communications', title: 'Corporate Communications', description: 'Protect and grow your brand by tracking every story, spokesperson, and quote about you.', points: ['See your brand coverage across all media', 'Get alerted before negative stories spread', 'Brief leadership with ready-made reports']},
          {navTitle: 'Startups & Growing Businesses', title: 'Startups & Growing Businesses', description: 'Get comprehensive media insight without breaking the bank.', points: ['Track brand and competitor mentions', 'Follow important industry issues', 'Share clear coverage summaries with your team']},
          {navTitle: 'Researchers & Academics', title: 'Researchers & Academics', description: 'Access a searchable archive of news for research and analysis.', points: ['Explore historical media coverage', 'Follow topics across media types', 'Organize relevant articles efficiently']},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Understand how campaigns and brand stories appear in the news.', points: ['Measure campaign visibility', 'Compare coverage with competitors', 'Track sentiment and share of voice']},
          {navTitle: 'PR & Agency', title: 'PR & Agency', description: 'Give clients a clear view of media coverage and results.', points: ['Monitor multiple brands and topics', 'Send timely coverage updates', 'Build reports ready to share']},
        ],
      },
      family: {
        titleLines: ['Need more than news? Complete the picture.'],
        description: 'Pair Newstensity with social listening or expert research. Same team, same dashboard experience, one partner for every media question.',
      },
      cta: {
        title: 'Know what the news says about your brand, every day',
        description: 'Try Newstensity free and get your first coverage report from real headlines.',
        primary: 'Start Free Trial',
        secondary: 'Talk to Sales',
      },
    },
  },
};
