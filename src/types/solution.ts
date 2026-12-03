export type SolutionProduct = {
  title: string;
  href: string;
  description: string;
  label: string;
  image: string;
  imageAlt: string;
};

export type SolutionPageData = {
  title: string;
  heroTitle: string;
  description: string;
  metaDescription?: string;
  sectionTitle: string;
  sectionDescription?: string;
  cardTitle: string;
  cardDescription: string;
  products: SolutionProduct[];
  bannerTitle: string;
  bannerDescription: string;
  icon: string;
  content?: SolutionContent;
};

export type SolutionContent = {
  metrics: {value: string; label: string}[];
  steps: {title: string; description: string; icon: string}[];
  differentiators: {title: string; description: string; icon: string}[];
  audiences: {title: string; description: string; icon: string}[];
  productFacts: {label: string; value: string}[];
  sections: {
    howItWorks: string;
    whyBinokular: string;
    whyTitle: string;
    whyDescription: string;
    trackedTitle: string;
    trackedValue: string;
    archiveDescription: string;
    whoItsFor: string;
    audienceTitle: string;
    audienceDescription: string;
    ourProducts: string;
    productSectionTitle: string;
    productSectionDescription: string;
    confidentDecisions: string;
    confidentDescription: string;
    footerEyebrow: string;
    trial: string;
    exploreSolution: string;
    learnMore: string;
    step: string;
  };
};
