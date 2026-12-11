import type {Product} from '@/types/product';

export const jangkara: Product = {
  slug: 'jangkara',
  name: 'Jangkara',
  visual: '/images/products/product-jangkara.webp',
  heroGradient: 'linear-gradient(115deg,#679c98,#315d59)',
  content: {
    en: {
      category: 'Digital Research',
      description: 'The story behind the data, told by experts. Research reports built on carefully verified data and expert industry analysis.',
      coverage: ['Weekly Reports', 'Monthly Reports', 'Annual Reports', 'Industry Spotlight', 'Trending Issues', 'Custom Research'],
      hero: {cta: 'Consult Our Team', alert: 'Trending Issue', exportLabel: 'Create Report'},
      difference: {
        headline: [{text: 'Numbers meet', accent: 'narratives.'}],
        description: 'Most platforms offer either numbers or commentary. Jangkara brings both together: verified data, interpreted by researchers who know your industry.',
        metrics: [
          {value: '360°', label: 'Brand Health Index', detail: 'A complete view of how healthy your brand is, backed by verified data.', icon: 'infinity'},
          {value: 'Verified', label: 'Data quality', detail: 'Every data point is checked by people before it reaches your report.', icon: 'grid'},
          {value: '3', label: 'Report cadences', detail: 'Weekly, monthly, and annual reports, or a custom scope.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Research built around your needs',
        description: 'No two clients are the same, so no two reports are identical. Jangkara tailors the scope, timeframe, and delivery format to your priorities.',
        cards: [
          {title: 'Quantitative + qualitative', description: 'The data shows what happened. Our researchers verify it and explain why, with industry context you can act on.', icon: 'trend', tone: 'dark'},
          {title: 'Weekly & monthly reports', description: 'Industry analysis from a week or a month of media monitoring.', icon: 'chart', tags: ['Weekly', 'Monthly', 'Annual']},
          {title: 'Trending Issue', description: 'Free research on trending issues, published by our team on Medium.', icon: 'live'},
          {title: 'Industry Spotlight', description: 'In-depth analysis of an industry issue, timed to your decision cycle.', icon: 'users', tone: 'red'},
          {title: 'Annual Report', description: 'A full year of industry issues and public relations performance, in one report.', icon: 'chart'},
          {title: 'Expert research team', description: 'Every project is handled end to end by experienced researchers, so the quality of the data and the analysis stays in human hands.', icon: 'file'},
        ],
      },
      process: {
        title: 'Behind the Scenes',
        description: 'Our researchers collect and verify the data by hand, then turn it into a narrative you can act on.',
        steps: [
          {title: 'Collect data', description: 'Our research team gathers and organizes data around your question and research scope.', tags: ['industry', 'policy', '"public opinion"', '#region', '#crisis', '#topic'], visual: 'tracking-list', visualLabel: 'Research scope'},
          {title: 'Analyze', description: 'Researchers verify each data point, add industry context, and interpret the findings. The analysis is conducted by people, not AI.', tags: ['Verified data', 'Expert review', 'Industry context'], visual: 'research-analysis'},
          {title: 'Report', description: 'We present the findings in weekly, monthly, annual, or custom reports, available in PDF or PowerPoint.', tags: [], visual: 'verified-report'},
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
        description: 'Jangkara reports are researched and written by our team. Need to follow your issues day to day? Explore the other Binokular products.',
      },
      cta: {
        title: 'Turn verified data into decisions',
        description: 'Tell us your question. Our research team will scope a report around it.',
        primary: 'Consult Our Team',
        secondary: 'See Sample Report',
      },
    },
  },
};
