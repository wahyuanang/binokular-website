import type {Product, ProductContent} from '@/types/product';

const metrics: ProductContent['difference']['metrics'] = [
  {value: '12,000+', label: 'Media outlets', detail: 'Online, newspapers, magazines, tabloids, TV, and radio.', icon: 'infinity'},
  {value: '200', label: 'Print titles', detail: 'Newspapers, magazines, and tabloids.', icon: 'grid'},
  {value: '34', label: 'TV & radio channels', detail: 'Broadcast media monitored every day.', icon: 'clock'},
];

const featureCards: ProductContent['features']['cards'] = [
  {icon: 'trend', title: 'AI speed, human quality assurance', description: 'AI processes coverage in real time, then analysts verify each result before it reaches your dashboard.', tone: 'dark'},
  {icon: 'chart', title: 'Media database since 2013', description: 'Years of archived coverage to compare periods and spot long-term trends.'},
  {icon: 'live', title: 'Real-time monitoring', description: 'Track news across every corner of Indonesia as it is published.'},
  {icon: 'users', title: 'Custom dashboards', description: 'Filter by region, media type, or metric and see your brand presence anywhere.', tone: 'red'},
  {icon: 'bell', title: 'Personalized notifications', description: 'Get alerted the moment a critical event or topic hits the news.'},
  {icon: 'file', title: 'Tailored reports', description: 'Industry analysis, crisis reports, event audits, and public perception studies, built around your needs.'},
];

const coverage = ['Online News', 'Newspapers', 'Magazines', 'Tabloids', 'Television', 'Radio', 'National to Regional'];
const familyTitleLines = ['Need more than news?', 'Complete the picture.'];
const imageAlt = 'Bino Premium media monitoring dashboard';

export const binoPremium: Product = {
  slug: 'bino-premium',
  name: 'Bino Premium',
  visual: '/images/products/product-bino-premium.webp',
  heroGradient: 'linear-gradient(115deg,#ba242d,#5b171d)',
  content: {
    en: {
      category: 'Premium Media Monitoring',
      description: 'Premium news monitoring with analyst-verified coverage from 12,000+ media outlets, tailored to the issues that matter to your organization.',
      coverage,
      hero: {cta: 'Start Monitoring Now', alert: 'Critical issue alert', exportLabel: 'Export Report'},
      difference: {
        headline: [{text: 'Speed from AI.'}, {text: '', accent: 'Reliability from people.'}],
        description: 'AI processes coverage from more than 12,000 media outlets in real time. Our analysts check every result and decide what it means for you, so you can rely on it when quality matters most.',
        metrics,
      },
      features: {
        title: 'Trusted insight for confident decisions',
        description: 'From tier-1 national media to local outlets, Bino Premium gives you complete, verified coverage and reports tailored to the decisions you need to make.',
        cards: featureCards,
      },
      process: {
        title: 'How Bino Premium works',
        description: 'We collect the coverage that matches your keywords. AI brings the speed, analysts bring the accuracy, and the results become reports you can use.',
        steps: [
          {title: 'Article clipping', description: 'Track relevant coverage across online news, print, TV, and radio using your keywords. Add terms as your monitoring needs change.', tags: ['#yourbrand', '@competitor', '#PressRelease', '#issue', '+ Add keyword'], visual: 'tracking-list'},
          {title: 'News classification & tracking', description: 'Articles are classified by sentiment and news trend, then grouped by topic. Custom news trend analysis is also available as a Bino Premium service.', tags: ['Sentiment', 'News trend', 'Custom news trend']},
          {title: 'Analyst-reviewed reports', description: 'Our team reviews the coverage and analysis, then delivers clear reports ready to share as PDF or PowerPoint files.', tags: ['Report sent', 'PDF & PPT'], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Who can use Bino Premium?',
        description: 'For corporations and institutions that cannot afford to miss a single headline. See how each team uses it.',
        imageAlt,
        cases: [
          {navTitle: 'PR & Communications', title: 'PR & Communications', description: 'Real-time updates on the coverage that matters to your brand.', points: ['Daily clipping from 12,000+ media outlets', 'Personalized alerts for critical issues', 'Reports ready for leadership briefings']},
          {navTitle: 'Crisis Management', title: 'Crisis Management', description: 'Spot emerging issues early and coordinate your response with verified coverage.', points: ['Early warnings for critical topics', 'Track coverage across regions and channels', 'Keep stakeholders aligned with clear reports']},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Measure how campaigns and brand stories travel across the media.', points: ['Compare brand and competitor visibility', 'Understand sentiment and share of voice', 'See campaign coverage in one dashboard']},
          {navTitle: 'Government Relations', title: 'Government Relations', description: 'Follow public issues and policy conversations across national and local media.', points: ['Monitor relevant issues and institutions', 'Follow coverage from national to regional outlets', 'Build a reliable record for briefings']},
        ],
      },
      family: {titleLines: familyTitleLines},
      cta: {
        title: 'Never miss a headline that matters',
        description: 'Try Bino Premium and see your brand coverage across 12,000+ media outlets.',
        primary: 'Start Free Trial',
        secondary: 'Talk to Sales',
      },
    },
    id: {
      category: 'Pemantauan Media Premium',
      description: 'Pemantauan berita premium dengan pemberitaan dari lebih dari 12.000 media yang diverifikasi analis dan disesuaikan dengan isu penting bagi organisasi Anda.',
      coverage,
      hero: {cta: 'Mulai Monitoring', alert: 'Peringatan isu penting', exportLabel: 'Ekspor Laporan'},
      difference: {
        headline: [{text: 'Kecepatan dari AI.'}, {text: '', accent: 'Keandalan dari manusia.'}],
        description: 'AI memproses pantauan dari lebih dari 12.000 media secara real-time. Analis kami memeriksa setiap hasil agar Anda dapat mengandalkannya.',
        metrics,
      },
      features: {
        title: 'Insight tepercaya untuk keputusan yang mantap',
        description: 'Dari media nasional tier-1 hingga media lokal, Bino Premium memberikan pantauan lengkap dan terverifikasi serta laporan yang sesuai dengan keputusan Anda.',
        cards: featureCards,
      },
      process: {
        title: 'Cara kerja Bino Premium',
        description: 'Kami mengumpulkan berita sesuai kata kunci Anda. AI memberikan kecepatan, analis menghadirkan akurasi, dan hasilnya menjadi laporan yang siap digunakan.',
        steps: [
          {title: 'Kliping berita', description: 'Pantau pemberitaan yang relevan di media daring, cetak, televisi, dan radio menggunakan kata kunci Anda. Tambahkan kata kunci sesuai perubahan kebutuhan pemantauan.', tags: ['#merekAnda', '@pesaing', '#SiaranPers', '#isu', '+ Tambah kata kunci'], visual: 'tracking-list', visualLabel: 'Daftar kata kunci'},
          {title: 'Klasifikasi & pemantauan berita', description: 'Artikel diklasifikasikan berdasarkan sentimen dan tren berita, lalu dikelompokkan menurut topik. Analisis tren berita khusus juga tersedia sebagai layanan Bino Premium.', tags: ['Sentimen', 'Tren berita', 'Tren berita khusus']},
          {title: 'Laporan yang ditinjau analis', description: 'Tim kami meninjau pemberitaan dan analisis, lalu menyajikan laporan yang jelas dan siap dibagikan dalam format PDF atau PowerPoint.', tags: ['Laporan terkirim', 'PDF & PPT'], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Siapa yang dapat menggunakan Bino Premium?',
        description: 'Untuk perusahaan dan institusi yang tidak ingin melewatkan satu pun berita penting. Lihat kebutuhan setiap tim.',
        imageAlt,
        cases: [
          {navTitle: 'PR & Komunikasi', title: 'PR & Komunikasi', description: 'Pembaruan real-time tentang pemberitaan yang penting bagi brand Anda.', points: ['Kliping harian dari 12.000+ media', 'Notifikasi khusus untuk isu penting', 'Laporan siap untuk pengarahan pimpinan']},
          {navTitle: 'Manajemen Krisis', title: 'Manajemen Krisis', description: 'Temukan isu sejak dini dan koordinasikan respons dengan pantauan media terverifikasi.', points: ['Peringatan dini untuk topik penting', 'Pantau pemberitaan lintas wilayah dan kanal', 'Selaraskan pemangku kepentingan melalui laporan']},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Ukur jangkauan kampanye dan cerita brand di berbagai media.', points: ['Bandingkan visibilitas brand dan kompetitor', 'Pahami sentimen dan share of voice', 'Lihat pemberitaan kampanye dalam satu dashboard']},
          {navTitle: 'Hubungan Pemerintah', title: 'Hubungan Pemerintah', description: 'Pantau isu publik dan kebijakan di media nasional maupun lokal.', points: ['Pantau isu dan institusi terkait', 'Ikuti berita nasional hingga daerah', 'Susun arsip yang tepercaya untuk pengarahan']},
        ],
      },
      family: {titleLines: familyTitleLines},
      cta: {
        title: 'Jangan lewatkan berita yang penting',
        description: 'Coba Bino Premium dan lihat pantauan brand Anda di lebih dari 12.000 media.',
        primary: 'Mulai Uji Coba Gratis',
        secondary: 'Hubungi Sales',
      },
    },
  },
};
