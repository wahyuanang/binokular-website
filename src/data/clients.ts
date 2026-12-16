import {getLocalized} from '@/lib/locale';
import {homePartners} from '@/data/home';

export const clientLogos = [
  homePartners[1], homePartners[2], homePartners[3], homePartners[4], homePartners[5], homePartners[11],
  homePartners[6], homePartners[9], homePartners[8], homePartners[10], homePartners[7], homePartners[0],
] as const;

/**
 * Sectors Binokular has worked with. `image` (WebP in /public/images/industries) is optional:
 * featured sectors without a photo fall back to an icon tile.
 * Photos: Unsplash License (unsplash.com/license), photo ids 1604719312566-8912e9227c6a, 1786532852011-443cba5dc9fe,
 * 1786209273552-3b57dec47c94, 1558289282-647de9fdf608.
 */
export const clientIndustries = [
  {id: 'retail', featured: true, image: '/images/industries/retail.webp'},
  {id: 'energy', featured: true, image: '/images/industries/energy.webp'},
  {id: 'mining', featured: true, image: '/images/industries/mining.webp'},
  {id: 'agriculture', featured: true, image: '/images/industries/agriculture.webp'},
  {id: 'fmcg'},
  {id: 'automotive'},
  {id: 'finance'},
  {id: 'government'},
  {id: 'infrastructure'},
  {id: 'construction'},
  {id: 'telecommunications'},
  {id: 'technology'},
  {id: 'transportation'},
  {id: 'tourism'},
] as const satisfies readonly {id: string; featured?: boolean; image?: string}[];

export type ClientIndustryId = (typeof clientIndustries)[number]['id'];

export const clientPageContent = {
  en: {
    metaTitle: 'Our Clients | Binokular',
    metaDescription: 'Trusted by organizations across Indonesia to monitor the media conversations that matter.',
    heroEyebrow: 'Our clients',
    heroTitle: 'Trusted by various teams across Indonesia',
    heroDescription: 'From energy and automotive to telecommunications and infrastructure, organizations rely on Binokular to follow the conversations that matter to them.',
    moreClients: '...and 300+ other organizations across Indonesia.',
    industriesEyebrow: 'Industries',
    industriesTitle: 'Across every industry that lives in the news',
    industriesDescription: 'Every sector has its own conversations, risks, and audiences. We tailor monitoring to the issues that matter in yours.',
    sectorCountLabel: 'industry sectors served',
    sectorSummary: 'Brands, ministries, and state-owned enterprises in these sectors already monitor their media with Binokular.',
    otherSectorsLabel: 'Other sectors',
    industries: {
      retail: 'Retail', energy: 'Energy', mining: 'Mining', agriculture: 'Agriculture & Plantation',
      fmcg: 'FMCG', automotive: 'Automotive', finance: 'Finance & Banking', government: 'Government',
      infrastructure: 'Infrastructure', construction: 'Construction & Building Materials', telecommunications: 'Telecommunications',
      technology: 'Technology & Digital', transportation: 'Transportation & Aviation', tourism: 'Travel & Tourism',
    },
    industryNotes: {
      retail: 'Consumer sentiment, campaigns, and store issues',
      energy: 'Fuel prices, energy transition, and public policy',
      mining: 'Smelters, downstreaming, and community issues',
      agriculture: 'Commodities, food security, and plantations',
    },
    ctaTitle: 'Join 300+ companies that read the media\nwith Binokular',
    ctaDescription: 'Tell us what you want to monitor, and we will set up a demo around your brand.',
    ctaPrimary: 'Request a Demo', ctaSecondary: 'Talk to Sales',
  },
  id: {
    metaTitle: 'Klien Kami | Binokular',
    metaDescription: 'Dipercaya organisasi di Indonesia untuk memantau percakapan media yang penting.',
    heroEyebrow: 'Klien kami',
    heroTitle: 'Dipercaya berbagai tim di seluruh Indonesia',
    heroDescription: 'Dari energi dan otomotif hingga telekomunikasi dan infrastruktur, berbagai organisasi mengandalkan Binokular untuk mengikuti percakapan yang penting bagi mereka.',
    moreClients: '...dan lebih dari 300 organisasi lainnya di seluruh Indonesia.',
    industriesEyebrow: 'Industri',
    industriesTitle: 'Mendukung berbagai industri yang menjadi sorotan media',
    industriesDescription: 'Setiap sektor memiliki percakapan, risiko, dan audiens yang berbeda. Kami menyesuaikan pemantauan dengan isu yang penting bagi industri Anda.',
    sectorCountLabel: 'sektor industri telah dilayani',
    sectorSummary: 'Brand, kementerian, dan BUMN di sektor-sektor berikut sudah memantau media mereka bersama Binokular.',
    otherSectorsLabel: 'Sektor lainnya',
    industries: {
      retail: 'Ritel', energy: 'Energi', mining: 'Pertambangan', agriculture: 'Pertanian & Perkebunan',
      fmcg: 'FMCG', automotive: 'Otomotif', finance: 'Keuangan & Perbankan', government: 'Pemerintahan',
      infrastructure: 'Infrastruktur', construction: 'Konstruksi & Bahan Bangunan', telecommunications: 'Telekomunikasi',
      technology: 'Teknologi & Digital', transportation: 'Transportasi & Penerbangan', tourism: 'Perjalanan & Pariwisata',
    },
    industryNotes: {
      retail: 'Sentimen konsumen, kampanye, dan isu gerai',
      energy: 'Harga BBM, transisi energi, dan kebijakan publik',
      mining: 'Smelter, hilirisasi, dan isu masyarakat sekitar',
      agriculture: 'Komoditas, ketahanan pangan, dan perkebunan',
    },
    ctaTitle: 'Bergabung dengan 300+ perusahaan yang memahami media bersama Binokular',
    ctaDescription: 'Ceritakan hal yang ingin Anda pantau, lalu kami siapkan demo sesuai kebutuhan brand Anda.',
    ctaPrimary: 'Minta Demo', ctaSecondary: 'Hubungi Tim Sales',
  },
} as const;

export type ClientPageContent = (typeof clientPageContent)[keyof typeof clientPageContent];

export function getClientPageContent(locale: string): ClientPageContent {
  return getLocalized(clientPageContent, locale);
}
