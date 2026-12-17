/** Company contact details shown in the footer and contact areas. */

export type Office = {
  /** Also used as the translation key: `footer.<key>Office`. */
  key: 'jakarta' | 'yogyakarta';
  address: string;
  phone: string;
  phoneHref: string;
  whatsapp?: {label: string; href: string};
  mapsHref: string;
};

export const offices: readonly Office[] = [
  {
    key: 'jakarta',
    address: 'Jalan H. Nudin No. 60, RT 005 RW 03, Lebak Bulus, Cilandak, Jakarta Selatan 12440.',
    phone: '(021) 227 68255',
    phoneHref: 'tel:+622122768255',
    whatsapp: {label: '0812 2511 8856', href: 'https://wa.me/6281225118856'},
    mapsHref: 'https://maps.app.goo.gl/CQMBQ4AeiboeFA966',
  },
  {
    key: 'yogyakarta',
    address: 'Jalan Matraman Ringinsari, RT 01 RW 49, Maguwoharjo, Depok, Sleman, Yogyakarta.',
    phone: '(0274) 433 3958',
    phoneHref: 'tel:+622744333958',
    mapsHref: 'https://maps.app.goo.gl/iRh5dXWibkYUdG39A',
  },
];

export type SocialPlatform = 'threads' | 'instagram' | 'facebook' | 'tiktok';

export const socialLinks: readonly {platform: SocialPlatform; label: string; href: string}[] = [
  {platform: 'threads', label: 'Threads', href: 'https://www.threads.com/@binokularid?igshid=NTc4MTIwNjQ2YQ=='},
  {platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/binokularid?hvrq=bTI1eWt6czVtNDIx'},
  {platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/share/1Z5gZNykky/?mibextid=wwXIfr'},
  {platform: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@binokular_id?_r=1&_t=ZS-9CI7bOmCP5O'},
];
