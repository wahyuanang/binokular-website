export const homeUseCases = [
  {
    number: '01',
    key: 'controlMarket',
    points: ['nlpSentiment', 'predictiveAnalytics', 'automatedAnalysis', 'automatedRecommendation', 'anomalyDetection'],
    image: '/images/home/action-control-market.webp',
  },
  {
    number: '02',
    key: 'turnAssumption',
    points: ['protectReputation', 'emergingTrends', 'publicSentiment', 'strategicDecisions'],
    image: '/images/home/action-turn-assumption.webp',
  },
  {
    number: '03',
    key: 'boostImpact',
    points: ['realtimeFeedback', 'competitiveIntelligence', 'crisisManagement', 'influencerIdentification', 'contentInspiration', 'reputationManagement', 'productPenetration'],
    image: '/images/home/action-boost-impact.webp',
  },
] as const;

export const homeFeatureData = [
  {key: 'news', products: ['Newstensity', 'Bino Premium'], solutionHref: '/solutions/news-monitoring'},
  {key: 'social', products: ['Socindex'], solutionHref: '/solutions/social-media-monitoring'},
  {key: 'research', products: ['Jangkara', 'Jasvara'], solutionHref: '/solutions/digital-research'},
] as const;

/** Example platform logos shown on the Socindex slide of the feature carousel. */
export const homeSocialIcons = [
  {name: 'TikTok', src: '/images/elements/social-tiktok.svg', width: 24, height: 24},
  {name: 'YouTube', src: '/images/elements/social-youtube.svg', width: 16, height: 16},
  {name: 'Instagram', src: '/images/elements/social-instagram.svg', width: 20, height: 20},
  {name: 'Facebook', src: '/images/elements/social-facebook.svg', width: 20, height: 20},
  {name: 'X', src: '/images/elements/social-x.svg', width: 24, height: 24},
  {name: 'LinkedIn', src: '/images/elements/social-linkedin.svg', width: 24, height: 24},
] as const;

export const homePartners = [
  {name: 'The Body Shop', image: '/images/logos/the-body-shop.webp'},
  {name: 'Pertamina', image: '/images/logos/pertamina.webp'},
  {name: 'Gojek', image: '/images/logos/gojek.webp'},
  {name: 'PT SMI', image: '/images/logos/pt-smi.webp'},
  {name: 'Toyota', image: '/images/logos/toyota.webp'},
  {name: 'XL Axiata', image: '/images/logos/xl-axiata.webp'},
  {name: 'ACSET', image: '/images/logos/acset.webp'},
  {name: 'Astra', image: '/images/logos/astra.webp'},
  {name: 'Angkasa Pura', image: '/images/logos/angkasa-pura.webp'},
  {name: 'Tiga Roda', image: '/images/logos/tigaroda.webp'},
  {name: 'PT Smelting', image: '/images/logos/pt-smelting.webp'},
  {name: 'Traveloka', image: '/images/logos/traveloka.webp'},
] as const;

export const homeTestimonialKeys = ['one', 'two', 'three'] as const;
export const homeFaqKeys = ['one', 'two', 'three', 'four', 'five'] as const;

export const homeInsightArticles = [
  {key: 'one'},
  {key: 'two'},
  {key: 'three'},
] as const;

