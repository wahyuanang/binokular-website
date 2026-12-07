import type {Product} from '@/types/product';

export const jangkara: Product = {
  slug: 'jangkara',
  name: 'Jangkara',
  visual: '/images/products/binopremium-product.png',
  heroGradient: 'linear-gradient(115deg,#679c98,#315d59)',
  content: {
    en: {
      category: 'Digital Research',
      description: 'The story behind the data, told by experts. Research reports that combine news and social media data with industry analysis.',
      coverage: ['Weekly Reports', 'Monthly Reports', 'Annual Reports', 'Industry Spotlight', 'Trending Issues', 'Custom Research'],
      hero: {cta: 'Consult Our Team', alert: 'Trending Issue', exportLabel: 'Create Report'},
      tickerLabel: 'RESEARCH OUTPUT',
      difference: {
        headline: [{text: 'Numbers meet', accent: 'narratives.'}],
        description: 'Most platforms offer either quantitative dashboards or human commentary. Jangkara integrates both: big-data monitoring tools, complemented by qualitative analysis and industry context.',
        metrics: [
          {value: '360°', label: 'Brand Health Index', detail: 'How healthy your brand is, measured through news and social media.', icon: 'infinity'},
          {value: '2', label: 'Data sources', detail: 'News and social media, combined in one study.', icon: 'grid'},
          {value: '3', label: 'Report cadences', detail: 'Weekly, monthly, and annual reports, or a custom scope.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Research built around your needs',
        description: 'No two clients are the same, so no two reports are identical. Jangkara tailors the scope, timeframe, and delivery format to your priorities.',
        cards: [
          {title: 'Quantitative + qualitative', description: 'Machine-collected data shows what happened. Our researchers explain why, with industry context you can act on.', icon: 'trend', tone: 'dark'},
          {title: 'Weekly & monthly reports', description: 'Industry analysis from a week or a month of media monitoring.', icon: 'chart', tags: ['Weekly', 'Monthly', 'Annual']},
          {title: 'Trending Issue', description: 'Free research on trending issues, published by our team on Medium.', icon: 'live'},
          {title: 'Industry Spotlight', description: 'In-depth analysis of an industry issue, timed to your decision cycle.', icon: 'users', tone: 'red'},
          {title: 'Annual Report', description: 'A full year of industry issues and public relations performance, in one report.', icon: 'chart'},
          {title: 'Expert research team', description: 'Every project is handled by researchers, supported by AI, not replaced by it.', icon: 'file'},
        ],
      },
      process: {
        title: 'Behind the Scenes',
        description: 'Our machines harvest years of news and social conversation. Our researchers turn it into a narrative.',
        steps: [
          {title: 'Collect data', description: 'News and social media data, collected and organized at scale.', tags: ['industry', 'policy', '"public opinion"', '#region', '#crisis', '#topic']},
          {title: 'Analyze', description: 'Qualitative industry analysis by the Jangkara research team, with minimal AI assistance.', tags: ['Positive', 'Neutral', 'Negative']},
          {title: 'Report', description: 'Findings delivered as weekly, monthly, annual, or custom reports.', tags: ['Report sent', 'PDF or PPT']},
        ],
      },
      audience: {
        title: 'Who can use Jangkara?',
        description: 'For governments and corporations that need evidence, not just dashboards. See how each team uses it.',
        imageAlt: 'Jangkara dashboard preview',
        cases: [
          {navTitle: 'Ministries & Agencies', title: 'Ministries & Agencies', description: 'Monitor public sentiment on national and local issues, and anticipate crises early.', points: ['Track public response to policies', 'Evaluate program outcomes with data', 'Get early warnings on emerging issues']},
          {navTitle: 'Legislative Bodies', title: 'Legislative Bodies', description: 'Evidence-based insight for legislation and public communication.', points: ['Understand public response to proposed policies', 'Track issues across regions', 'Prepare evidence-led briefings']},
          {navTitle: 'Local Authorities', title: 'Local Authorities', description: 'Understand local concerns and how communities respond to public programs.', points: ['Monitor local issues and sentiment', 'Measure public program response', 'Spot emerging concerns early']},
          {navTitle: 'Corporations', title: 'Corporations', description: 'Put market and public conversations into context for strategic decisions.', points: ['Assess industry and brand health', 'Understand stakeholder expectations', 'Support strategy with expert analysis']},
        ],
      },
      family: {
        titleLines: ['Prefer to monitor it yourself?'],
        description: 'Jangkara reports are built on Newstensity and Socindex. Use the same tools to monitor news and social media on your own.',
      },
      cta: {
        title: 'Turn media data into decisions',
        description: 'Tell us your question. Our research team will scope a report around it.',
        primary: 'Consult Our Team',
        secondary: 'See Sample Report',
      },
    },
  },
};
