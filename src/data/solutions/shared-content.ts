import type {SolutionDetails} from '@/types/solution';

export const solutionHeroElements = [
  {src: '/images/elements/element1.svg', position: 'top-left'},
  {src: '/images/elements/element3.svg', position: 'top-right'},
  {src: '/images/elements/element2.svg', position: 'bottom-left'},
  {src: '/images/elements/element4.svg', position: 'bottom-right'},
] as const;

/** Default details used by solutions that do not define their own. */
export const defaultSolutionDetails: SolutionDetails = {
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
};
