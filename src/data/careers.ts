import {getLocalized} from '@/lib/locale';

export type CareerRole = {
  slug: string;
  title: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  contract: 'Freelance' | 'Full-time';
  location: 'Yogyakarta' | 'Jakarta';
  posted: string;
  department: string;
};

/** Open roles. The slug is used in `/about-us/career/<slug>`. */
export const careerRoles: readonly CareerRole[] = [
  {slug: 'freelance-editor', title: 'Freelance Editor', workMode: 'Remote', contract: 'Freelance', location: 'Yogyakarta', posted: 'Jun 25, 2026', department: 'Editorial'},
  {slug: 'programmer', title: 'Programmer', workMode: 'Hybrid', contract: 'Full-time', location: 'Yogyakarta', posted: 'Jul 10, 2026', department: 'Technology'},
  {slug: 'marketing-consultant', title: 'Marketing Consultant', workMode: 'On-site', contract: 'Full-time', location: 'Jakarta', posted: 'Jun 25, 2026', department: 'Marketing'},
];

export function getCareerRole(slug: string): CareerRole | undefined {
  return careerRoles.find((role) => role.slug === slug);
}

export type CareerRoleDetails = {
  about: string;
  qualifications: readonly string[];
  workingHours: readonly {name: string; description: string; time: string}[];
  deadline: string;
  applicationInstruction: string;
  applicationEmail: string;
  applicationSubject: string;
};

const roleDetails: Record<string, {en: CareerRoleDetails; id: CareerRoleDetails}> = {
  'freelance-editor': {
    en: {
      about: 'Join our media monitoring team as a freelance editor. You will work from home on a rolling shift schedule, based in Yogyakarta or the surrounding area.',
      qualifications: ['Final-year student or bachelor’s graduate (any major)', 'Maximum age 26', 'Fluent in English, proven by a TOEFL score of at least 475', 'Based in Yogyakarta and the surrounding area', 'Owns a laptop', 'Able to work from home (remote)'],
      workingHours: [
        {name: 'Weekdays', description: 'Monday–Friday, rolling shift', time: '05.00–13.00 or 13.00–21.00 WIB'},
        {name: 'Weekend', description: 'Sunday', time: '05.00–13.00 WIB'},
        {name: 'National holidays', description: 'Rolling shift', time: '05.00–13.00 or 13.00–21.00 WIB'},
      ],
      deadline: 'Jul 25, 2026', applicationInstruction: 'Send your complete CV and your latest TOEFL certificate by email, no later than July 25, 2026.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Editor',
    },
    id: {
      about: 'Bergabunglah dengan tim pemantauan media kami sebagai editor freelance. Pekerjaan dilakukan dari rumah dengan jadwal shift bergilir, berdomisili di Yogyakarta atau sekitarnya.',
      qualifications: ['Mahasiswa tingkat akhir atau lulusan sarjana dari jurusan apa pun', 'Usia maksimal 26 tahun', 'Menguasai bahasa Inggris dengan skor TOEFL minimal 475', 'Berdomisili di Yogyakarta dan sekitarnya', 'Memiliki laptop', 'Dapat bekerja dari rumah (remote)'],
      workingHours: [
        {name: 'Hari kerja', description: 'Senin–Jumat, shift bergilir', time: '05.00–13.00 atau 13.00–21.00 WIB'},
        {name: 'Akhir pekan', description: 'Minggu', time: '05.00–13.00 WIB'},
        {name: 'Hari libur nasional', description: 'Shift bergilir', time: '05.00–13.00 atau 13.00–21.00 WIB'},
      ],
      deadline: '25 Jul 2026', applicationInstruction: 'Kirim CV lengkap dan sertifikat TOEFL terbaru melalui email paling lambat 25 Juli 2026.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Editor',
    },
  },
  programmer: {
    en: {
      about: 'Help build and maintain the software behind Binokular’s media intelligence products. You will work with a cross-functional team to deliver dependable tools for clients.',
      qualifications: ['Experience building and maintaining software applications', 'Comfortable working with modern web technologies', 'Strong problem-solving and communication skills', 'Able to collaborate with product and engineering teammates'],
      workingHours: [{name: 'Weekdays', description: 'Monday–Friday, hybrid schedule', time: '09.00–17.00 WIB'}],
      deadline: 'Open until filled', applicationInstruction: 'Send your CV and a short note about your relevant experience by email.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Programmer',
    },
    id: {
      about: 'Bantu mengembangkan dan memelihara perangkat lunak untuk produk intelijen media Binokular. Kamu akan bekerja bersama tim lintas fungsi untuk menghadirkan perangkat yang andal bagi klien.',
      qualifications: ['Berpengalaman mengembangkan dan memelihara aplikasi perangkat lunak', 'Terbiasa menggunakan teknologi web modern', 'Memiliki kemampuan pemecahan masalah dan komunikasi yang baik', 'Mampu bekerja sama dengan tim produk dan engineering'],
      workingHours: [{name: 'Hari kerja', description: 'Senin–Jumat, jadwal hybrid', time: '09.00–17.00 WIB'}],
      deadline: 'Selama posisi tersedia', applicationInstruction: 'Kirim CV dan ringkasan pengalaman yang relevan melalui email.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Programmer',
    },
  },
  'marketing-consultant': {
    en: {
      about: 'Help organizations understand how Binokular can support their media monitoring and research needs. You will build client relationships and shape practical solutions with our team.',
      qualifications: ['Experience in marketing, consulting, or client-facing roles', 'Strong presentation and relationship-building skills', 'Curiosity about media, communications, and research', 'Able to work on-site with the Jakarta team'],
      workingHours: [{name: 'Weekdays', description: 'Monday–Friday, on-site schedule', time: '09.00–17.00 WIB'}],
      deadline: 'Open until filled', applicationInstruction: 'Send your CV and a short note about your relevant experience by email.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Marketing Consultant',
    },
    id: {
      about: 'Bantu organisasi memahami bagaimana Binokular mendukung kebutuhan pemantauan media dan riset mereka. Kamu akan membangun hubungan dengan klien dan merancang solusi praktis bersama tim.',
      qualifications: ['Berpengalaman di bidang marketing, konsultasi, atau posisi yang berhadapan dengan klien', 'Memiliki kemampuan presentasi dan membangun relasi yang baik', 'Tertarik pada media, komunikasi, dan riset', 'Bersedia bekerja di kantor bersama tim Jakarta'],
      workingHours: [{name: 'Hari kerja', description: 'Senin–Jumat, bekerja di kantor', time: '09.00–17.00 WIB'}],
      deadline: 'Selama posisi tersedia', applicationInstruction: 'Kirim CV dan ringkasan pengalaman yang relevan melalui email.', applicationEmail: 'novita@binokular.net', applicationSubject: 'Marketing Consultant',
    },
  },
};

export function getCareerRoleDetails(slug: string, locale: string): CareerRoleDetails | undefined {
  const details = roleDetails[slug];
  return details ? getLocalized(details, locale) : undefined;
}

export const careerDetailCopy = {
  en: {breadcrumb: 'Breadcrumb', career: 'Career', about: 'About the role', qualifications: 'Qualifications', workingHours: 'Working hours', jobSummary: 'Job summary', employment: 'Employment', workType: 'Work type', location: 'Location', deadline: 'Deadline', posted: 'Posted', apply: 'Apply now', applyEmail: 'Apply via email', posterTitle: 'Job poster', poster: 'Job poster (from the original post)', howToApply: 'How to apply', email: 'Email', subject: 'Subject', otherRoles: 'Other open roles', seeAllRoles: 'See all roles', viewDetails: 'View details', share: 'Share', copied: 'Link copied'},
  id: {breadcrumb: 'Navigasi halaman', career: 'Karier', about: 'Tentang posisi', qualifications: 'Kualifikasi', workingHours: 'Jam kerja', jobSummary: 'Ringkasan posisi', employment: 'Status kerja', workType: 'Tipe kerja', location: 'Lokasi', deadline: 'Batas lamaran', posted: 'Diposting', apply: 'Lamar sekarang', applyEmail: 'Lamar melalui email', posterTitle: 'Poster lowongan', poster: 'Poster lowongan dari publikasi asli', howToApply: 'Cara melamar', email: 'Email', subject: 'Subjek', otherRoles: 'Lowongan lainnya', seeAllRoles: 'Lihat semua lowongan', viewDetails: 'Lihat detail', share: 'Bagikan', copied: 'Tautan tersalin'},
} as const;

export const careerContent = {
  en: {
    metaTitle: 'Careers | Binokular', metaDescription: 'Grow your career with Binokular. Explore open roles and join our media intelligence team.',
    eyebrow: "We're hiring", title: 'Grow with us',
    description: 'Binokular is looking for curious, talented people to help build a successful and innovative future. We are committed to an inclusive workplace that supports every team member’s professional growth.',
    openRoles: 'open roles', nowHiring: 'Now hiring', moreRoles: 'More open roles', moreRolesSummary: 'Marketing, research, sales & more', seeRoles: 'See open roles', openApplication: 'Send an open application',
    positionsEyebrow: 'Open positions', positionsTitle: 'Find your role', searchLabel: 'Search', searchPlaceholder: 'Search roles, e.g. Editor',
    filters: {all: 'All', Remote: 'Remote', Hybrid: 'Hybrid', 'On-site': 'On-site', Freelance: 'Freelance', 'Full-time': 'Full-time'},
    posted: 'Posted', viewDetails: 'View details', showing: 'Showing', positions: 'open positions', noResults: 'No roles match your search. Try another title or filter.',
    ctaTitle: 'Don’t see the right role?', ctaDescription: 'Send us your CV and tell us how you would like to contribute. We will reach out when something fits.', ctaButton: 'Send open application',
  },
  id: {
    metaTitle: 'Karier | Binokular', metaDescription: 'Kembangkan karier bersama Binokular. Lihat lowongan dan bergabung dengan tim intelijen media kami.',
    eyebrow: 'Kami membuka lowongan', title: 'Berkembang bersama kami',
    description: 'Binokular mencari orang-orang berbakat dan penuh rasa ingin tahu untuk membangun masa depan yang sukses dan inovatif. Kami berkomitmen menciptakan lingkungan kerja inklusif yang mendukung perkembangan setiap anggota tim.',
    openRoles: 'lowongan tersedia', nowHiring: 'Kami sedang mencari', moreRoles: 'Posisi lainnya', moreRolesSummary: 'Marketing, riset, sales, dan lainnya', seeRoles: 'Lihat lowongan', openApplication: 'Kirim lamaran terbuka',
    positionsEyebrow: 'Posisi terbuka', positionsTitle: 'Temukan peranmu', searchLabel: 'Cari', searchPlaceholder: 'Cari posisi, misalnya Editor',
    filters: {all: 'Semua', Remote: 'Remote', Hybrid: 'Hybrid', 'On-site': 'Di kantor', Freelance: 'Freelance', 'Full-time': 'Penuh waktu'},
    posted: 'Diposting', viewDetails: 'Lihat detail', showing: 'Menampilkan', positions: 'posisi terbuka', noResults: 'Tidak ada posisi yang cocok. Coba kata kunci atau filter lain.',
    ctaTitle: 'Belum menemukan posisi yang cocok?', ctaDescription: 'Kirim CV dan ceritakan kontribusi yang ingin kamu berikan. Kami akan menghubungi saat ada posisi yang sesuai.', ctaButton: 'Kirim lamaran terbuka',
  },
} as const;

export type CareerContent = (typeof careerContent)[keyof typeof careerContent];
export type CareerDetailCopy = (typeof careerDetailCopy)[keyof typeof careerDetailCopy];

export function getCareerContent(locale: string): CareerContent {
  return getLocalized(careerContent, locale);
}

export function getCareerDetailCopy(locale: string): CareerDetailCopy {
  return getLocalized(careerDetailCopy, locale);
}
