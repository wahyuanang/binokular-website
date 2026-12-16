/** Main navbar menu. `key` is the translation key under `navigation.<key>`. */
export type NavItem = {
  key: 'home' | 'solutions' | 'product' | 'insight' | 'about';
  href: string;
  /** Each `key` is translated under `navigation.submenu.<key>`. */
  children: readonly {key: string; href: string}[];
};

export const mainNavigation: readonly NavItem[] = [
  {key: 'home', href: '/', children: []},
  {
    key: 'solutions',
    href: '/solutions',
    children: [
      {key: 'newsMonitoring', href: '/solutions/news-monitoring'},
      {key: 'socialMediaMonitoring', href: '/solutions/social-media-monitoring'},
      {key: 'digitalResearch', href: '/solutions/digital-research'},
    ],
  },
  {
    key: 'product',
    href: '/product/bino-premium',
    children: [
      {key: 'binoPremium', href: '/product/bino-premium'},
      {key: 'newstensity', href: '/product/newstensity'},
      {key: 'socindex', href: '/product/socindex'},
      {key: 'jangkara', href: '/product/jangkara'},
    ],
  },
  {
    key: 'insight',
    href: '/insight',
    children: [],
  },
  {
    key: 'about',
    href: '/about-us',
    children: [
      {key: 'aboutUs', href: '/about-us'},
      {key: 'client', href: '/about-us/client'},
      {key: 'career', href: '/about-us/career'},
    ],
  },
];
