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
  {icon: 'file', title: 'Tailored reports', description: 'Choose your report format and delivery schedule, from hourly updates to 3 or 5 reports per day. Each report is tailored to your needs.'},
];

const coverage = ['Newspapers', 'Magazines', 'Tabloids', 'Online Portals', 'Radio', 'Television'];
const familyTitleLines = ['Need more than news?', 'Complete the picture.'];
const imageAlt = 'Bino Premium media monitoring dashboard';

const metricsId: ProductContent['difference']['metrics'] = [
  {value: '12.000+', label: 'Media', detail: 'Daring, surat kabar, majalah, tabloid, TV, dan radio.', icon: 'infinity'},
  {value: '200', label: 'Judul media cetak', detail: 'Surat kabar, majalah, dan tabloid.', icon: 'grid'},
  {value: '34', label: 'Kanal TV & radio', detail: 'Media siaran yang dipantau setiap hari.', icon: 'clock'},
];

const featureCardsId: ProductContent['features']['cards'] = [
  {icon: 'trend', title: 'Kecepatan AI, verifikasi manusia', description: 'AI memproses pemberitaan secara real-time, lalu analis memverifikasi setiap hasil sebelum masuk ke dashboard Anda.', tone: 'dark'},
  {icon: 'chart', title: 'Database media sejak 2013', description: 'Arsip pemberitaan bertahun-tahun untuk membandingkan periode dan melihat tren jangka panjang.'},
  {icon: 'live', title: 'Pemantauan real-time', description: 'Ikuti berita dari seluruh penjuru Indonesia begitu dipublikasikan.'},
  {icon: 'users', title: 'Dashboard khusus', description: 'Saring menurut wilayah, jenis media, atau metrik dan lihat kehadiran brand Anda di mana pun.', tone: 'red'},
  {icon: 'bell', title: 'Notifikasi khusus', description: 'Dapatkan peringatan begitu peristiwa atau isu penting muncul di pemberitaan.'},
  {icon: 'file', title: 'Laporan sesuai kebutuhan', description: 'Pilih format dan jadwal pengiriman laporan, mulai dari pembaruan per jam hingga 3 atau 5 laporan per hari. Setiap laporan disesuaikan dengan kebutuhan Anda.'},
];

const coverageId = ['Surat Kabar', 'Majalah', 'Tabloid', 'Portal Daring', 'Radio', 'Televisi'];

export const binoPremium: Product = {
  slug: 'bino-premium',
  name: 'Bino Premium',
  visual: '/images/products/product-bino-premium.webp',
  heroGradient: 'linear-gradient(115deg,#ba242d,#5b171d)',
  content: {
    en: {
      category: 'Media Monitoring',
      description: 'Your ultimate news tracker. Curated coverage from 12,000+ media outlets, checked by analysts, full custom for the issues that matter.',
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
          {navTitle: 'PR & Communications', title: 'PR & Communications', description: 'Real-time updates on the coverage that matters to your brand.', points: ['Daily clipping from 10,000+ media outlets', 'Real-time monitoring across TV, radio, print, and online', 'Reports ready for leadership briefings'], image: '/images/products/audience/bino-premium-pr-communications.webp'},
          {navTitle: 'Crisis Management', title: 'Crisis Management', description: 'Spot emerging issues early and respond with verified coverage from national to local media.', points: ['Real-time insights as coverage develops', 'Coverage from tier 1 national to tier 3 local outlets', 'Analyst-reviewed reports to align stakeholders'], image: '/images/products/audience/bino-premium-crisis-management.webp'},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'See how campaigns and brand stories travel across newspapers, TV, radio, and online media.', points: ['Compare brand and competitor visibility', 'Understand sentiment across media types', 'Custom dashboards for campaign coverage'], image: '/images/products/audience/bino-premium-marketing-brand.webp'},
          {navTitle: 'Government Relations', title: 'Government Relations', description: 'Follow public issues and policy coverage from national headlines to regional news.', points: ['Monitor the issues and institutions you follow', 'Filter coverage by region, media type, or metric', 'Build a reliable coverage record for briefings'], image: '/images/products/audience/bino-premium-government-relations.webp'},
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
      category: 'Pemantauan Media',
      description: 'Pemantau berita andalan Anda. Pemberitaan pilihan dari 12.000+ media, diperiksa analis, dan sepenuhnya disesuaikan dengan isu yang penting.',
      coverage: coverageId,
      hero: {cta: 'Mulai Monitoring', alert: 'Peringatan isu penting', exportLabel: 'Ekspor Laporan'},
      difference: {
        headline: [{text: 'Kecepatan dari AI.'}, {text: '', accent: 'Keandalan dari manusia.'}],
        description: 'AI memproses pemberitaan dari lebih dari 12.000 media secara real-time. Analis kami memeriksa setiap hasil dan menentukan maknanya bagi Anda, sehingga bisa diandalkan saat kualitas paling penting.',
        metrics: metricsId,
      },
      features: {
        title: 'Insight tepercaya untuk keputusan yang mantap',
        description: 'Dari media nasional tier-1 hingga media lokal, Bino Premium memberikan pantauan lengkap dan terverifikasi serta laporan yang sesuai dengan keputusan Anda.',
        cards: featureCardsId,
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
        imageAlt: 'Dashboard pemantauan media Bino Premium',
        cases: [
          {navTitle: 'PR & Komunikasi', title: 'PR & Komunikasi', description: 'Pembaruan real-time tentang pemberitaan yang penting bagi brand Anda.', points: ['Kliping harian dari 10.000+ media', 'Pemantauan real-time di TV, radio, cetak, dan daring', 'Laporan siap untuk pengarahan pimpinan'], image: '/images/products/audience/bino-premium-pr-communications.webp'},
          {navTitle: 'Manajemen Krisis', title: 'Manajemen Krisis', description: 'Temukan isu sejak dini dan tanggapi dengan pemberitaan terverifikasi dari media nasional hingga lokal.', points: ['Insight real-time seiring berkembangnya pemberitaan', 'Pemberitaan dari media nasional tier 1 hingga lokal tier 3', 'Laporan yang ditinjau analis untuk menyelaraskan pemangku kepentingan'], image: '/images/products/audience/bino-premium-crisis-management.webp'},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Lihat bagaimana kampanye dan cerita brand menyebar di koran, TV, radio, dan media daring.', points: ['Bandingkan visibilitas brand dan kompetitor', 'Pahami sentimen di berbagai jenis media', 'Dashboard khusus untuk pemberitaan kampanye'], image: '/images/products/audience/bino-premium-marketing-brand.webp'},
          {navTitle: 'Hubungan Pemerintah', title: 'Hubungan Pemerintah', description: 'Ikuti isu publik dan pemberitaan kebijakan dari berita nasional hingga media daerah.', points: ['Pantau isu dan institusi yang Anda ikuti', 'Saring pemberitaan menurut wilayah, jenis media, atau metrik', 'Susun arsip pemberitaan yang tepercaya untuk pengarahan'], image: '/images/products/audience/bino-premium-government-relations.webp'},
        ],
      },
      family: {titleLines: ['Butuh lebih dari berita?', 'Lengkapi gambarannya.']},
      cta: {
        title: 'Jangan lewatkan berita yang penting',
        description: 'Coba Bino Premium dan lihat pantauan brand Anda di lebih dari 12.000 media.',
        primary: 'Mulai Uji Coba Gratis',
        secondary: 'Hubungi Sales',
      },
    },
  },
};
