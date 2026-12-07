import {getLocalized} from '@/lib/locale';

/** Service options in the demo request form. `label` is a product name and stays the same in every locale, except `other`. */
export const trialServices = [
  {value: 'news-monitoring', label: 'News Monitoring'},
  {value: 'social-listening', label: 'Social Media Listening'},
  {value: 'newstensity', label: 'Newstensity'},
  {value: 'jangkara', label: 'Jangkara Research'},
] as const;

export const trialSubmissionContent = {
  en: {
    meta: {title: 'Request a Demo | Binokular', description: 'Tell us what you need. We will prepare a Binokular demo around your brand.'},
    hero: {
      eyebrow: 'Request a Demo',
      title: 'See Binokular in action on your brand',
      description: 'Tell us what you need. We will set up a demo with your keywords and contact you to schedule it.',
      stepsLabel: 'Demo steps',
      steps: ['Send your request', 'We prepare your demo', 'See it live'],
    },
    form: {
      title: 'Tell us about you',
      requiredNote: 'Fields marked * are required.',
      aboutYou: 'About you',
      fields: {
        name: {label: 'Full name', placeholder: 'Your full name'},
        email: {label: 'Working email', placeholder: 'name@company.com'},
        phone: {label: 'Phone number', placeholder: 'e.g. 0812 3456 7890'},
        company: {label: 'Company', placeholder: 'Your company name'},
        industry: {label: 'Industry', placeholder: 'e.g. Banking, FMCG, Government'},
        city: {label: 'City', placeholder: 'e.g. Jakarta'},
      },
      needs: 'What you need',
      service: {label: 'Required service', placeholder: 'Select a service', other: 'Other'},
      agency: {label: 'Agency', placeholder: 'Are you an agency?', yes: 'Yes', no: 'No'},
      note: {label: 'Note', placeholder: 'Anything else we should know? Goals, timeline, or questions.'},
      antiSpam: {label: 'I’m not a robot', badge: 'Anti-spam\ncheck', error: 'Please check this box to continue.'},
      submit: 'Send Request',
      privacy: 'We only use your details to contact you about this demo.',
      success: {
        title: 'Request sent!',
        description: 'Thanks for your interest in Binokular. Our team will contact you soon to schedule your demo.',
        readInsights: 'Read Our Insights',
        backHome: 'Back to Home',
      },
    },
  },
  id: {
    meta: {title: 'Minta Demo | Binokular', description: 'Ceritakan kebutuhan pemantauan media Anda. Tim Binokular akan menyiapkan demo sesuai brand Anda.'},
    hero: {
      eyebrow: 'Minta Demo',
      title: 'Lihat Binokular bekerja untuk brand Anda',
      description: 'Ceritakan kebutuhan Anda. Kami akan menyiapkan demo dengan kata kunci pilihan Anda dan menghubungi Anda untuk menjadwalkannya.',
      stepsLabel: 'Tahapan demo',
      steps: ['Kirim permintaan', 'Kami siapkan demo', 'Lihat langsung'],
    },
    form: {
      title: 'Ceritakan tentang Anda',
      requiredNote: 'Kolom bertanda * wajib diisi.',
      aboutYou: 'Tentang Anda',
      fields: {
        name: {label: 'Nama lengkap', placeholder: 'Nama lengkap Anda'},
        email: {label: 'Email kerja', placeholder: 'name@company.com'},
        phone: {label: 'Nomor telepon', placeholder: 'e.g. 0812 3456 7890'},
        company: {label: 'Perusahaan', placeholder: 'Nama perusahaan Anda'},
        industry: {label: 'Industri', placeholder: 'cth. Perbankan, FMCG, Pemerintahan'},
        city: {label: 'Kota', placeholder: 'cth. Jakarta'},
      },
      needs: 'Kebutuhan Anda',
      service: {label: 'Layanan yang dibutuhkan', placeholder: 'Pilih layanan', other: 'Lainnya'},
      agency: {label: 'Agensi', placeholder: 'Apakah Anda agensi?', yes: 'Ya', no: 'Tidak'},
      note: {label: 'Catatan', placeholder: 'Apa lagi yang perlu kami ketahui? Tujuan, jadwal, atau pertanyaan.'},
      antiSpam: {label: 'Saya bukan robot', badge: 'Pemeriksaan\nanti-spam', error: 'Centang kotak ini untuk melanjutkan.'},
      submit: 'Kirim Permintaan',
      privacy: 'Detail Anda hanya digunakan untuk menghubungi Anda mengenai demo ini.',
      success: {
        title: 'Permintaan terkirim!',
        description: 'Terima kasih atas ketertarikan Anda pada Binokular. Tim kami akan segera menghubungi Anda untuk menjadwalkan demo.',
        readInsights: 'Baca Insight',
        backHome: 'Kembali ke Beranda',
      },
    },
  },
} as const;

export type TrialSubmissionContent = (typeof trialSubmissionContent)[keyof typeof trialSubmissionContent];
export type TrialFormContent = TrialSubmissionContent['form'];

export function getTrialSubmissionContent(locale: string): TrialSubmissionContent {
  return getLocalized(trialSubmissionContent, locale);
}
