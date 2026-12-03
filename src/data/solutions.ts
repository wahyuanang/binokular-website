export const solutionPages = {
  'news-monitoring': {
    title: 'News Monitoring',
    heroTitle: 'News Monitoring Solutions Designed for PR and Communications Experts',
    description: 'Track coverage of your brand, competitors, and industry across print, online, radio, and TV.',
    sectionTitle: 'From Headlines to Insights, See How Media Frames Your Brand',
    cardTitle: 'From Thousands of Articles to One Clear Report',
    cardDescription: 'We collect the coverage that matches your keywords. AI-driven speed meets human expertise for quality assurance, and the results become reports and intuitive dashboards.',
    products: [
      {title: 'Bino Premium', href: '/product', description: 'Comprehensive insights into traditional and modern media, with real-time updates and personalized notifications for critical events.', label: 'Your ultimate news tracker', image: '/images/products-img/binopremium-product.png', imageAlt: 'Bino Premium media monitoring dashboard preview'},
      {title: 'Newstensity', href: '/product/newstensity', description: 'Combine news and social media monitoring in one dashboard and compare social buzz with traditional coverage.', label: 'Affordable media insights', image: '/images/products-img/binopremium-product.png', imageAlt: 'Newstensity media monitoring dashboard preview'},
    ],
    bannerTitle: 'Know What the Media Says About Your Brand, Every Day',
    bannerDescription: 'Monitor news coverage across print, online, radio, and TV with AI-driven speed and human quality assurance.',
    icon: 'newspaper',
  },
  'social-media-monitoring': {
    title: 'Social Media Monitoring',
    heroTitle: 'Social Media Monitoring That Keeps You Close to Every Conversation',
    description: 'Understand what audiences say about your brand, competitors, and industry across social platforms.',
    sectionTitle: 'From Social Conversations to a Clearer Picture of Your Brand',
    cardTitle: 'See the Conversations Behind the Numbers',
    cardDescription: 'Bring mentions, sentiment, and emerging topics together in one view. Follow the discussion as it moves and share clear, timely updates with your team.',
    products: [
      {title: 'Newstensity', href: '/product/newstensity', description: 'Combine news and social media monitoring in one dashboard and compare social buzz with traditional coverage.', label: 'Social listening and media insights', image: '/images/products-img/binopremium-product.png', imageAlt: 'Newstensity media monitoring dashboard preview'},
    ],
    bannerTitle: 'Stay in Tune With the Conversations Around Your Brand',
    bannerDescription: 'Monitor public conversations and media coverage together to spot changes and respond with context.',
    icon: 'globe',
  },
  'digital-research': {
    title: 'Digital Research',
    heroTitle: 'Digital Research Built on Reliable Media Data',
    description: 'Explore media coverage and public conversations to understand trends, topics, and changing perceptions.',
    sectionTitle: 'From Media Data to Research You Can Put to Work',
    cardTitle: 'Find the Context Behind Every Trend',
    cardDescription: 'Search structured media coverage, compare periods, and follow topics over time. Make research easier to explore, explain, and share.',
    products: [
      {title: 'Bino Premium', href: '/product', description: 'Search a rich media archive and build a clearer view of brands, industries, and public issues over time.', label: 'Research media with confidence', image: '/images/products-img/binopremium-product.png', imageAlt: 'Binokular media analytics dashboard preview'},
    ],
    bannerTitle: 'Turn Media History Into a Stronger Point of View',
    bannerDescription: 'Explore broad media coverage and historical data to uncover the context behind the latest headlines.',
    icon: 'chart',
  },
} as const;

export const solutionHeroElements = [
  {src: '/images/elements/element1.svg', position: 'top-left'},
  {src: '/images/elements/element3.svg', position: 'top-right'},
  {src: '/images/elements/element2.svg', position: 'bottom-left'},
  {src: '/images/elements/element4.svg', position: 'bottom-right'},
] as const;

export type SolutionSlug = keyof typeof solutionPages;
export type Solution = (typeof solutionPages)[SolutionSlug];

export const solutionContent = {
  metrics: [
    {value: '12,000+', label: 'news sources daily'},
    {value: 'Since 2010', label: 'news archive'},
    {value: '300+', label: 'companies use Binokular'},
  ],
  steps: [
    {title: 'Collect relevant data', description: 'We gather coverage and conversations that match the topics and keywords your team follows.', icon: 'search'},
    {title: 'Organize the signal', description: 'Relevant stories are grouped into useful themes so your team can spot what is changing.', icon: 'filter'},
    {title: 'Turn it into insight', description: 'Clear reports and dashboards help teams share findings and choose their next action.', icon: 'file'},
  ],
  differentiators: [
    {title: 'Broad media coverage', description: 'Follow news and public conversations across a wide range of media formats.', icon: 'globe'},
    {title: 'AI speed, human accuracy', description: 'AI-supported monitoring combines with human quality assurance.', icon: 'shield'},
  ],
  audiences: [
    {title: 'PR & Communications', description: 'Stay current on coverage and stories that matter to your brand.', icon: 'megaphone'},
    {title: 'Crisis Management', description: 'Get timely signals when critical events and topics emerge.', icon: 'alert'},
    {title: 'Marketing & Brand', description: 'Track competitors and conversations across your industry.', icon: 'trending-up'},
    {title: 'Researchers & Institutions', description: 'Explore historical media data and long-term trends.', icon: 'graduation-cap'},
  ],
  productFacts: [
    {label: 'Media types', value: 'Newspapers, magazines, online portals, radio, and TV'},
    {label: 'Coverage', value: '12,000+ daily news sources, archived since 2010'},
    {label: 'Technology', value: 'AI-driven speed with human quality assurance'},
    {label: 'Features', value: 'Customizable keywords, reports, and dashboards'},
  ],
  sections: {
    howItWorks: 'How it works',
    whyBinokular: 'Why Binokular',
    whyTitle: 'Complete Data, Verified by Analysts',
    whyDescription: 'Media coverage from Indonesia and around the world.',
    trackedTitle: 'News items tracked every day',
    trackedValue: '12,000+',
    archiveDescription: 'Archives back to 2010 help you compare periods and spot long-term trends.',
    whoItsFor: "Who it's for",
    audienceTitle: 'Made for teams that live on media data',
    audienceDescription: 'From daily coverage reports to research and crisis response.',
    ourProducts: 'Our products',
    productSectionTitle: 'Choose the monitoring that fits your team',
    productSectionDescription: 'Explore a clear view of your media coverage and the tools behind it.',
    confidentDecisions: 'Built for confident decisions',
    confidentDescription: 'Keep useful coverage and context close to the people who need it.',
    footerEyebrow: 'Binokular media monitoring',
    trial: 'Start Free Trial',
    exploreSolution: 'Explore solution',
    learnMore: 'Learn more about',
    step: 'Step',
  },
} as const;

export const solutionsOverview = {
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
} as const;
