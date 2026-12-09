import type {Solution} from '@/types/solution';

export const digitalResearch: Solution = {
  slug: 'digital-research',
  icon: 'chart',
  content: {
    en: {
      title: 'Digital Research',
      heroTitle: 'Digital Research That Turns Data into Actionable Narratives',
      description: '',
      metaDescription: 'Expert research built on verified data, to understand the context behind trends and public narratives.',
      sectionTitle: 'The Story Behind the Data, Told by Experts',
      sectionDescription: 'We pair verified data with expert analysis, so you get the story behind the numbers.',
      cardTitle: 'From Raw Data to In-Depth Reports',
      cardDescription: 'Jangkara pairs verified data with qualitative industry analysis for more comprehensive reports.',
      products: [
        {title: 'Jangkara', href: '/product/jangkara', description: 'Put verified data in context with expert-led industry, policy, and business impact analysis.', label: 'Insights beyond numbers', image: '/images/products/solution-jangkara.webp', imageAlt: 'Jangkara digital research dashboard preview'},
        {title: 'Jasvara', href: '/product', description: 'A survey platform where people can share their opinions, take part in surveys, and earn money for their participation.', label: 'Share your voice, earn money', image: '/images/products/solution-jangkara.webp', imageAlt: 'Jasvara survey platform preview'},
      ],
      bannerTitle: 'Have a Business Question That Needs an Answer?',
      bannerDescription: 'Get verified data and qualitative industry analysis from the Jangkara research team. Talk to us about regular reports, industry analysis, or crisis reports.',
      details: {
        metrics: [
          {value: 'Verified', label: 'data, checked by researchers'},
          {value: '3', label: 'report types: regular, industry, crisis'},
          {value: 'Expert-led', label: 'analysis by people'},
        ],
        steps: [
          {title: 'Collect Data', description: 'Relevant data collected and organized by our research team.', icon: 'file'},
          {title: 'Analyze', description: 'Every data point is verified, then analyzed by the Jangkara research team, entirely by people.', icon: 'filter'},
          {title: 'Report', description: 'Comprehensive reports with industry, policy, and business impact analysis.', icon: 'search'},
        ],
        differentiators: [
          {title: 'Verified Data', description: 'Every data point is checked by researchers before it reaches your report.', icon: 'filter'},
          {title: 'Industry, Policy & Business Impact', description: 'Data put in context for your sector.', icon: 'chart'},
        ],
        audiences: [
          {title: 'Ministries & Agencies', description: 'Public perception and policy impact reports.', icon: 'globe'},
          {title: 'Policy Advisors', description: 'Contextualized data for nuanced issues.', icon: 'graduation-cap'},
          {title: 'Business Strategists', description: 'Business impact analysis and industry-specific case studies.', icon: 'trending-up'},
          {title: 'Analysts & Corporate Teams', description: 'Industry-specific case studies and in-depth reporting.', icon: 'chart'},
        ],
        productFacts: [
          {label: 'Data quality', value: 'Verified by researchers'},
          {label: 'Core strengths', value: 'Industry, policy, and business impact analysis'},
          {label: 'Approach', value: 'Manual analysis by experts, without AI'},
          {label: 'Best for', value: 'Ministries, agencies, policy advisors, and corporate clients'},
        ],
        sections: {
          howItWorks: 'How it works', whyBinokular: 'Why Jangkara',
          whyTitle: 'Research Led by People, Backed by Data',
          whyDescription: 'For questions that need context, not just charts.',
          trackedTitle: 'Research by experienced analysts', trackedValue: 'Expert-led',
          archiveDescription: 'Built on manual analysis by experts, without AI.',
          whoItsFor: "Who it's for", audienceTitle: 'Built for Decision Makers',
          audienceDescription: 'For teams that need nuance before they decide.',
          ourProducts: 'Our products', productSectionTitle: 'Research Products for Every Perspective',
          productSectionDescription: 'Choose expert-led analysis built on verified data.',
          confidentDecisions: 'Why choose Jangkara?',
          confidentDescription: 'When you need to dive deep into trends and impacts, Jangkara offers qualitative insights.',
          footerEyebrow: 'Expert-led digital research', trial: 'Contact Us',
          exploreSolution: 'Explore solution', learnMore: 'Learn more about', step: 'Step',
        },
      },
    },
  },
};
