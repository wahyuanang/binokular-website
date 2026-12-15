import type {Locale} from './index';

export type ProductSlug = 'bino-premium' | 'newstensity' | 'socindex' | 'jangkara';

export type ProductMetricIcon = 'infinity' | 'grid' | 'clock';
export type ProductFeatureIcon = 'trend' | 'chart' | 'live' | 'users' | 'bell' | 'file';

export type ProductMetric = {
  value: string;
  label: string;
  detail: string;
  icon: ProductMetricIcon;
};

export type ProductFeature = {
  title: string;
  description: string;
  icon: ProductFeatureIcon;
  tone?: 'dark' | 'red';
  tags?: readonly string[];
};

export type ProductStep = {
  title: string;
  description: string;
  tags: readonly string[];
  visual?: 'tracking-list' | 'ai-processing' | 'research-analysis' | 'export-report' | 'verified-report';
  visualLabel?: string;
};

export type ProductUseCase = {
  navTitle: string;
  title: string;
  description: string;
  points: readonly string[];
  /** Optional illustration for this card; falls back to the product visual. */
  image?: string;
};

/** All text shown on a product page, in one language. */
export type ProductContent = {
  category: string;
  description: string;
  coverage: readonly string[];
  hero: {cta: string; alert: string; exportLabel: string};
  difference: {
    /** Each line renders as `text <accent>` followed by a line break. */
    headline: readonly {text: string; accent?: string}[];
    description: string;
    metrics: readonly ProductMetric[];
  };
  features: {title: string; description: string; cards: readonly ProductFeature[]};
  process: {title: string; description: string; steps: readonly ProductStep[]};
  audience: {title: string; description: string; imageAlt: string; cases: readonly ProductUseCase[]};
  family: {titleLines: readonly string[]; description?: string};
  cta: {title: string; description: string; primary: string; secondary: string};
};

export type Product = {
  slug: ProductSlug;
  name: string;
  visual: string;
  /** CSS gradient behind the hero dashboard image. */
  heroGradient: string;
  /** `en` is required; other locales fall back to `en` when missing. */
  content: {en: ProductContent} & Partial<Record<Exclude<Locale, 'en'>, ProductContent>>;
};
