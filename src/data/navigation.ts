/** Main navbar menu. `key` is the translation key under `navigation.<key>`. */
export type NavItem = {
  key: 'home' | 'solutions' | 'product' | 'insight' | 'about';
  href: string;
  children: readonly {label: string; href: string}[];
};

export const mainNavigation: readonly NavItem[] = [
  {key: 'home', href: '/', children: []},
  {
    key: 'solutions',
    href: '/solutions',
    children: [
      {label: 'News Monitoring', href: '/solutions/news-monitoring'},
      {label: 'Social Media Monitoring', href: '/solutions/social-media-monitoring'},
      {label: 'Digital Research', href: '/solutions/digital-research'},
    ],
  },
  {
    key: 'product',
    href: '/product/bino-premium',
    children: [
      {label: 'Bino Premium', href: '/product/bino-premium'},
      {label: 'Newstensity', href: '/product/newstensity'},
      {label: 'Socindex', href: '/product/socindex'},
      {label: 'Jangkara', href: '/product/jangkara'},
    ],
  },
  {
    key: 'insight',
    href: '/insight',
    children: [
      {label: 'Analysis', href: '/insight/analysis'},
      {label: 'Press Release', href: '/insight/press-release'},
    ],
  },
  {
    key: 'about',
    href: '/about-us',
    children: [
      {label: 'About Us', href: '/about-us'},
      {label: 'Client', href: '/about-us/client'},
      {label: 'Career', href: '/about-us/career'},
    ],
  },
];
