export const homeUseCases = [
  {
    number: '01',
    key: 'campaignManagers',
    points: ['aiLabeling', 'businessImpact', 'earlyWarning', 'expertRecommendations', 'independentReview'],
    image: '/images/home/ai-dashboard.png',
  },
  {
    number: '02',
    key: 'socialStrategists',
    points: ['audienceSentiment', 'trendingTopics', 'shareOfVoice', 'competitorBenchmark'],
    image: '/images/home/sentiment-chart.svg',
  },
  {
    number: '03',
    key: 'digitalMarketers',
    points: ['campaignPerformance', 'bestChannel', 'audienceSegment', 'contentTiming'],
    image: '/images/home/word-cloud.png',
  },
] as const;

export const homeFeatureData = [
  {key: 'social', product: 'Socindex'},
  {key: 'news', product: 'Newstensity'},
  {key: 'research', product: 'Bino Premium'},
  {key: 'crisis', product: 'Jangkara'},
] as const;

export const homePartners = [
  {name: 'The Body Shop', image: '/images/The-Body-Shop.png'},
  {name: 'Pertamina', image: '/images/pertamina.png'},
  {name: 'Gojek', image: '/images/gojek.png'},
  {name: 'PT SMI', image: '/images/PT-SMI.png'},
  {name: 'Toyota', image: '/images/toyota.png'},
  {name: 'XL Axiata', image: '/images/xl-axiata.png'},
  {name: 'ACSET', image: '/images/acset.png'},
  {name: 'Astra', image: '/images/astra.png'},
  {name: 'Angkasa Pura', image: '/images/Angkasapura.png'},
  {name: 'Tiga Roda', image: '/images/tigaroda.png'},
  {name: 'PT Smelting', image: '/images/PT.smelting.png'},
  {name: 'Traveloka', image: '/images/traveloka.png'},
] as const;

export const homeTestimonialKeys = ['one', 'two', 'three'] as const;
export const homeFaqKeys = ['one', 'two', 'three', 'four', 'five'] as const;

export const homeInsightArticles = [
  {key: 'one'},
  {key: 'two'},
  {key: 'three'},
] as const;

