import type {Product} from '@/types/product';

export const socindex: Product = {
  slug: 'socindex',
  name: 'Socindex',
  visual: '/images/products/product-socindex.webp',
  heroGradient: 'linear-gradient(115deg,#ba242d,#5b171d)',
  content: {
    en: {
      category: 'Social Media Monitoring',
      description: 'Know what social media really says about your brand. Every mention, every platform, and what it means for you, in one dashboard.',
      coverage: ['X (Twitter)', 'Facebook', 'Instagram', 'Threads', 'TikTok', 'YouTube', 'LinkedIn', 'Blogs', 'Forums', 'Google Reviews'],
      hero: {cta: 'Start Monitoring Now', alert: '#YourBrand trending', exportLabel: 'Export Report'},
      difference: {
        headline: [
          {text: 'Data without humans is', accent: 'just numbers.'},
          {text: 'Humans without data are', accent: 'just guessing.'},
        ],
        description: 'Socindex blends fast AI analysis with human expertise. AI detects trends and sentiment, and our analysts verify the accuracy. You get the best of both: technology and judgment.',
        metrics: [
          {value: 'Unlimited', label: 'Keywords, accounts, hashtags', detail: 'Stream data by account, keyword, and hashtag. No quota to manage.', icon: 'infinity'},
          {value: '10', label: 'Platforms, one dashboard', detail: 'X, Facebook, Instagram, Threads, TikTok, YouTube, LinkedIn, blogs, forums, Google Reviews.', icon: 'grid'},
          {value: '24/7', label: 'Real-time coverage', detail: 'Never miss important conversations. The dashboard is accessible any time.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Comprehensive coverage, actionable insight',
        description: 'Socindex tracks every major platform around the clock and turns the noise into reports you can act on, whether it is brand reputation, competitor buzz, or campaign feedback.',
        cards: [
          {title: 'Accurate sentiment, AI + NLP', description: 'Our in-house AI and NLP label every piece of data as positive, neutral, or negative, and then analysts check the edge cases.', icon: 'trend', tone: 'dark'},
          {title: 'Stream by account, keyword, hashtag', description: 'Register as many as you need. There is no quota to manage.', icon: 'chart', tags: ['#yourbrand', '@competitor', '"product launch"']},
          {title: 'Real-time, 24/7', description: 'One dashboard your whole team can open any time, from any device.', icon: 'live'},
          {title: 'Influencer database', description: 'Find nano, micro, and mega influencers who already talk about your industry.', icon: 'users', tone: 'red'},
          {title: 'Social Networking', description: 'Discover the people and communities shaping the conversation around your brand.', icon: 'chart'},
          {title: 'Custom, actionable reports', description: 'Reports shaped around your questions, reviewed by analysts before they reach you.', icon: 'file'},
        ],
      },
      process: {
        title: 'The Socindex Method',
        description: 'We cast a wide net over every major platform, then refine the results, so you get a global view of the conversation.',
        steps: [
          {title: 'Choose what to track', description: 'Set your keywords, hashtags, accounts, or topics. Add as many as your team needs.', tags: ['yourbrand', '@competitor', '#campaign2026', '+ Add keyword'], visual: 'tracking-list'},
          {title: 'Collect & label', description: 'AI processes mentions from 10+ platforms and automatically classifies each conversation by sentiment in real time.', tags: ['Positive', 'Neutral', 'Negative'], visual: 'ai-processing'},
          {title: 'Verify & report', description: 'Analysts refine the results and deliver custom reports on reputation, competitors, and campaigns. Export reports in Excel, PDF, or PowerPoint.', tags: [], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Who can use Socindex?',
        description: 'For corporations and brands that want to stay ahead of public perception. See how each team uses Socindex.',
        imageAlt: 'Socindex dashboard preview',
        cases: [
          {navTitle: 'Campaign & Marketing Teams', title: 'Campaign & Marketing Teams', description: 'Shape campaign strategy with audience insight and influencer mapping.', points: ['Follow campaign hashtags as they trend', 'Track audience response in real time', 'Spot influencers already talking about you']},
          {navTitle: 'Social Media Strategists', title: 'Social Media Strategists', description: 'Identify key players and the narratives worth responding to.', points: ['Understand audience sentiment', 'Find conversations gaining momentum', 'Benchmark your share of voice']},
          {navTitle: 'Researchers & Analysts', title: 'Researchers & Analysts', description: 'Turn large-scale social conversations into structured, useful insight.', points: ['Explore topics across platforms', 'Compare audience groups and periods', 'Use verified data in your analysis']},
          {navTitle: 'PR & Crisis Teams', title: 'PR & Crisis Teams', description: 'Catch reputational shifts early and coordinate a confident response.', points: ['Get alerts for emerging issues', 'Track conversation volume and sentiment', 'Share clear reports with stakeholders']},
        ],
      },
      family: {
        titleLines: ['Need more than social? Complete the picture.'],
        description: 'Pair Socindex with news monitoring or expert research. Same team, same dashboard experience, one partner for every media question.',
      },
      cta: {
        title: 'See what people say about your brand, starting today',
        description: 'Try Socindex free and get your first report from real conversations.',
        primary: 'Start Free Trial',
        secondary: 'Talk to Sales',
      },
    },
  },
};
