import type {Solution} from '@/types/solution';

export const socialMediaMonitoring: Solution = {
  slug: 'social-media-monitoring',
  icon: 'globe',
  content: {
    en: {
      title: 'Social Media Monitoring',
      heroTitle: 'Social Media Monitoring for Brands and Campaign Teams',
      description: '',
      metaDescription: 'Track social conversations about your brand, competitors, and campaigns, with audience sentiment and influencer insights.',
      sectionTitle: 'Know What Your Audience Really Thinks About You',
      sectionDescription: 'Track how customers and prospects talk about your brand and competitors, and review the social media campaigns you have run.',
      cardTitle: 'From Conversations to Campaign Insights',
      cardDescription: 'Socindex scans social content with NLP that reaches 83% accuracy on Bahasa Indonesia content. Advanced AI ensures speed, while human expertise keeps your data reliable.',
      products: [
        {title: 'Socindex', href: '/product/socindex', description: 'Understand how audiences respond to your brand, with influencer mapping and a database that groups the key players in your industry.', label: 'Your gateway to social insights', image: '/images/products/binopremium-product.png', imageAlt: 'Socindex social media monitoring dashboard preview'},
      ],
      bannerTitle: 'See How Social Media Conversations Could Impact Your Brand',
      bannerDescription: 'Track X (Twitter), Facebook, Instagram, LinkedIn, and more with audience insight, influencer mapping, and customizable reports. Try Socindex for free.',
      details: {
        metrics: [
          {value: 'No quota', label: 'data crawling'},
          {value: '83%', label: 'NLP accuracy (Bahasa Indonesia)'},
          {value: 'Nano to Mega', label: 'influencer database'},
        ],
        steps: [
          {title: 'Crawl', description: 'Data crawling with no quota, using NLP built for Bahasa Indonesia content.', icon: 'search'},
          {title: 'Sentiment Labeling', description: 'AI labels posts as positive, negative, or neutral toward the subject discussed.', icon: 'filter'},
          {title: 'Map & Report', description: 'Influencer mapping, competitor tracking, and customizable reports.', icon: 'users'},
        ],
        differentiators: [
          {title: 'Major Social Platforms, One Dashboard', description: 'X (Twitter), Facebook, Instagram, LinkedIn, Google Reviews, TikTok, YouTube.', icon: 'globe'},
          {title: 'Influencer Database', description: 'Find nano, micro, and mega influencers in your industry.', icon: 'users'},
        ],
        audiences: [
          {title: 'Campaign & Marketing Teams', description: 'Shape campaigns with audience insight and influencer mapping.', icon: 'megaphone'},
          {title: 'Social Media Strategists', description: 'Identify key players in your industry for impactful collaborations.', icon: 'trending-up'},
          {title: 'Researchers & Analysts', description: 'Study how public narratives form and shift over time, with data you can cite.', icon: 'graduation-cap'},
          {title: 'PR & Crisis Teams', description: 'Catch early signs of a negative narrative and respond before it spreads.', icon: 'alert'},
        ],
        productFacts: [
          {label: 'Platforms', value: 'X (Twitter), Facebook, Instagram, LinkedIn, Google Reviews, TikTok, YouTube'},
          {label: 'Key features', value: 'Custom reports and an influencer database (nano, micro, mega)'},
          {label: 'Technology', value: 'Advanced AI for speed, human expertise for reliability'},
          {label: 'Best for', value: 'Campaign and marketing teams, social media strategists, and researchers'},
        ],
        sections: {
          howItWorks: 'How it works', whyBinokular: 'Why Socindex',
          whyTitle: 'Everything You Need to Read Social Media',
          whyDescription: 'Tailored for teams whose focus is social platforms.',
          trackedTitle: 'NLP accuracy on Bahasa Indonesia content', trackedValue: '83%',
          archiveDescription: 'Advanced AI ensures speed, while human expertise guarantees the reliability of your data.',
          whoItsFor: "Who it's for", audienceTitle: 'Built for Social-First Teams',
          audienceDescription: 'For anyone who plans social campaigns or studies online conversations.',
          ourProducts: 'Our product', productSectionTitle: 'Meet Socindex',
          productSectionDescription: 'Your gateway to social insights.',
          confidentDecisions: 'Why choose Socindex?',
          confidentDescription: 'Understand your audience better and improve engagement with influencer data.',
          footerEyebrow: 'Your gateway to social insights', trial: 'Start Free Trial',
          exploreSolution: 'Explore solution', learnMore: 'Learn more about', step: 'Step',
        },
      },
    },
  },
};
