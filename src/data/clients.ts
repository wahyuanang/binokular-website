import {getLocalized} from '@/lib/locale';
import {homePartners} from '@/data/home';

export const clientLogos = [
  homePartners[1], homePartners[2], homePartners[3], homePartners[4], homePartners[5], homePartners[11],
  homePartners[6], homePartners[9], homePartners[8], homePartners[10], homePartners[7], homePartners[0],
] as const;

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
    industries: ['Retail', 'FMCG', 'Infrastructure', 'Automotive', 'Government', 'Finance', 'Telecommunications', 'Energy', 'Agriculture', 'Mining', 'Others'],
    ctaTitle: 'Join 300+ companies that read the media with Binokular',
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
    industries: ['Ritel', 'FMCG', 'Infrastruktur', 'Otomotif', 'Pemerintahan', 'Keuangan', 'Telekomunikasi', 'Energi', 'Pertanian', 'Pertambangan', 'Lainnya'],
    ctaTitle: 'Bergabung dengan 300+ perusahaan yang memahami media bersama Binokular',
    ctaDescription: 'Ceritakan hal yang ingin Anda pantau, lalu kami siapkan demo sesuai kebutuhan brand Anda.',
    ctaPrimary: 'Minta Demo', ctaSecondary: 'Hubungi Tim Sales',
  },
} as const;

export type ClientPageContent = (typeof clientPageContent)[keyof typeof clientPageContent];

export function getClientPageContent(locale: string): ClientPageContent {
  return getLocalized(clientPageContent, locale);
}
