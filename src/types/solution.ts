import type { Locale } from "./index";

export type SolutionSlug =
  | "news-monitoring"
  | "social-media-monitoring"
  | "digital-research";

export type SolutionProduct = {
  title: string;
  href: string;
  description: string;
  label: string;
  image: string;
  imageAlt: string;
  highlightTitle?: string;
  highlightDescription?: string;
  facts?: { label: string; value: string }[];
};

/** Metrics, steps, audiences and section labels of a solution page. */
export type SolutionDetails = {
  metrics: { value: string; label: string }[];
  steps: { title: string; description: string; icon: string }[];
  differentiators: { title: string; description: string; icon: string }[];
  audiences: { title: string; description: string; icon: string }[];
  productFacts: { label: string; value: string }[];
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

/** All text shown on a solution page, in one language. */
export type SolutionContent = {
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
  details: SolutionDetails;
};

export type Solution = {
  slug: SolutionSlug;
  /** Lucide icon key used by the solution feature components. */
  icon: string;
  /** `en` is required; other locales fall back to `en` when missing. */
  content: { en: SolutionContent } & Partial<
    Record<Exclude<Locale, "en">, SolutionContent>
  >;
};

/** Text of the `/solutions` overview page, in one language. */
export type SolutionsOverviewContent = {
  metadataTitle: string;
  metadataDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  linkLabel: string;
  cards: { title: string; description: string; href: string; icon: string }[];
};
