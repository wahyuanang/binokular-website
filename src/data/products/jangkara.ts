import type {Product} from '@/types/product';

export const jangkara: Product = {
  slug: 'jangkara',
  name: 'Jangkara',
  visual: '/images/products/product-jangkara.webp',
  heroGradient: 'linear-gradient(115deg,#679c98,#315d59)',
  content: {
    en: {
      category: 'Digital Research',
      description: 'The story behind the data, told by experts. Research reports built on carefully verified data and expert industry analysis.',
      coverage: ['Weekly Reports', 'Monthly Reports', 'Annual Reports', 'Industry Spotlight', 'Trending Issues', 'Custom Research'],
      hero: {cta: 'Consult Our Team', alert: 'Trending Issue', exportLabel: 'Create Report'},
      difference: {
        headline: [{text: 'Numbers meet', accent: 'narratives.'}],
        description: 'Most platforms offer either numbers or commentary. Jangkara brings both together: verified data, interpreted by researchers who know your industry.',
        metrics: [
          {value: '360°', label: 'Brand Health Index', detail: 'A complete view of how healthy your brand is, backed by verified data.', icon: 'infinity'},
          {value: 'Verified', label: 'Data quality', detail: 'Every data point is checked by people before it reaches your report.', icon: 'grid'},
          {value: '3', label: 'Report cadences', detail: 'Weekly, monthly, and annual reports, or a custom scope.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Research built around your needs',
        description: 'No two clients are the same, so no two reports are identical. Jangkara tailors the scope, timeframe, and delivery format to your priorities.',
        cards: [
          {title: 'Quantitative + qualitative', description: 'The data shows what happened. Our researchers verify it and explain why, with industry context you can act on.', icon: 'trend', tone: 'dark'},
          {title: 'Weekly & monthly reports', description: 'Industry analysis from a week or a month of media monitoring.', icon: 'chart', tags: ['Weekly', 'Monthly', 'Annual']},
          {title: 'Trending Issue', description: 'Free research on trending issues, published by our team on Medium.', icon: 'live'},
          {title: 'Industry Spotlight', description: 'In-depth analysis of an industry issue, timed to your decision cycle.', icon: 'users', tone: 'red'},
          {title: 'Annual Report', description: 'A full year of industry issues and public relations performance, in one report.', icon: 'chart'},
          {title: 'Expert research team', description: 'Every project is handled end to end by experienced researchers, so the quality of the data and the analysis stays in human hands.', icon: 'file'},
        ],
      },
      process: {
        title: 'Behind the Scenes',
        description: 'Our researchers collect and verify the data by hand, then turn it into a narrative you can act on.',
        steps: [
          {title: 'Collect data', description: 'Our research team gathers and organizes data around your question and research scope.', tags: ['industry', 'policy', '"public opinion"', '#region', '#crisis', '#topic'], visual: 'tracking-list', visualLabel: 'Research scope'},
          {title: 'Analyze', description: 'Researchers verify each data point, add industry context, and interpret the findings. The analysis is conducted by people, not AI.', tags: ['Verified data', 'Expert review', 'Industry context'], visual: 'research-analysis'},
          {title: 'Report', description: 'We present the findings in weekly, monthly, annual, or custom reports, available in PDF or PowerPoint.', tags: [], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Who can use Jangkara?',
        description: 'For governments and corporations that need evidence, not just dashboards. See how each team uses it.',
        imageAlt: 'Jangkara dashboard preview',
        cases: [
          {navTitle: 'Ministries & Agencies', title: 'Ministries & Agencies', description: 'Real-time and historical intelligence for evidence-based policy making.', points: ['Monitor public sentiment about policies', 'Evaluate program outcomes', 'Anticipate crises early'], image: '/images/products/audience/jangkara-ministries-agencies.webp'},
          {navTitle: 'Legislative Bodies', title: 'Legislative Bodies', description: 'Evidence for legislation and public communication, backed by human-curated analysis.', points: ['Gauge public sentiment about policies', 'Quantitative data with qualitative interpretation', 'A solid foundation for evidence-based policy'], image: '/images/products/audience/jangkara-legislative-bodies.webp'},
          {navTitle: 'Local Authorities', title: 'Local Authorities', description: 'Real-time and historical intelligence for local governments and the communities they serve.', points: ['Track public sentiment on local policies', 'Evaluate program outcomes with data', 'Anticipate local issues and crises'], image: '/images/products/audience/jangkara-local-authorities.webp'},
          {navTitle: 'Corporations', title: 'Corporations', description: 'Understand market trends, benchmark competitors, and manage corporate reputation with actionable insights.', points: ['Understand market trends', 'Benchmark competitors', 'Sharpen strategy for launches and crises'], image: '/images/products/audience/jangkara-corporations.webp'},
        ],
      },
      family: {
        titleLines: ['Prefer to monitor it yourself?'],
        description: 'Jangkara reports are researched and written by our team. Need to follow your issues day to day? Explore the other Binokular products.',
      },
      cta: {
        title: 'Turn verified data into decisions',
        description: 'Tell us your question. Our research team will scope a report around it.',
        primary: 'Consult Our Team',
        secondary: 'See Sample Report',
      },
    },
    id: {
      category: 'Riset Digital',
      description: 'Cerita di balik data, disampaikan oleh pakar. Laporan riset yang disusun dari data terverifikasi dan analisis industri oleh ahli.',
      coverage: ['Laporan Mingguan', 'Laporan Bulanan', 'Laporan Tahunan', 'Industry Spotlight', 'Isu Terkini', 'Riset Khusus'],
      hero: {cta: 'Konsultasi dengan Tim Kami', alert: 'Isu Terkini', exportLabel: 'Buat Laporan'},
      difference: {
        headline: [{text: 'Angka bertemu', accent: 'narasi.'}],
        description: 'Kebanyakan platform hanya menawarkan angka atau komentar. Jangkara menyatukan keduanya: data terverifikasi, ditafsirkan oleh peneliti yang memahami industri Anda.',
        metrics: [
          {value: '360°', label: 'Brand Health Index', detail: 'Gambaran lengkap tentang kesehatan brand Anda, didukung data terverifikasi.', icon: 'infinity'},
          {value: 'Terverifikasi', label: 'Kualitas data', detail: 'Setiap data diperiksa oleh manusia sebelum masuk ke laporan Anda.', icon: 'grid'},
          {value: '3', label: 'Jenis laporan berkala', detail: 'Laporan mingguan, bulanan, dan tahunan, atau cakupan khusus.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Riset yang disusun sesuai kebutuhan Anda',
        description: 'Tidak ada dua klien yang sama, jadi tidak ada dua laporan yang identik. Jangkara menyesuaikan cakupan, rentang waktu, dan format penyampaian dengan prioritas Anda.',
        cards: [
          {title: 'Kuantitatif + kualitatif', description: 'Data menunjukkan apa yang terjadi. Peneliti kami memverifikasinya dan menjelaskan mengapa, dengan konteks industri yang bisa Anda tindaklanjuti.', icon: 'trend', tone: 'dark'},
          {title: 'Laporan mingguan & bulanan', description: 'Analisis industri dari pemantauan media selama seminggu atau sebulan.', icon: 'chart', tags: ['Mingguan', 'Bulanan', 'Tahunan']},
          {title: 'Trending Issue', description: 'Riset gratis tentang isu terkini, dipublikasikan tim kami di Medium.', icon: 'live'},
          {title: 'Industry Spotlight', description: 'Analisis mendalam atas satu isu industri, disesuaikan dengan siklus keputusan Anda.', icon: 'users', tone: 'red'},
          {title: 'Laporan Tahunan', description: 'Isu industri dan kinerja public relations selama setahun penuh dalam satu laporan.', icon: 'chart'},
          {title: 'Tim riset pakar', description: 'Setiap proyek ditangani dari awal hingga akhir oleh peneliti berpengalaman, sehingga kualitas data dan analisis tetap di tangan manusia.', icon: 'file'},
        ],
      },
      process: {
        title: 'Di Balik Layar',
        description: 'Peneliti kami mengumpulkan dan memverifikasi data secara manual, lalu mengubahnya menjadi narasi yang bisa Anda tindaklanjuti.',
        steps: [
          {title: 'Kumpulkan data', description: 'Tim riset kami mengumpulkan dan menyusun data sesuai pertanyaan dan cakupan riset Anda.', tags: ['industri', 'kebijakan', '"opini publik"', '#wilayah', '#krisis', '#topik'], visual: 'tracking-list', visualLabel: 'Cakupan riset'},
          {title: 'Analisis', description: 'Peneliti memverifikasi setiap data, menambahkan konteks industri, dan menafsirkan temuan. Analisis dilakukan oleh manusia, bukan AI.', tags: ['Data terverifikasi', 'Tinjauan pakar', 'Konteks industri'], visual: 'research-analysis'},
          {title: 'Laporan', description: 'Kami menyajikan temuan dalam laporan mingguan, bulanan, tahunan, atau khusus, tersedia dalam PDF atau PowerPoint.', tags: [], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Siapa yang dapat menggunakan Jangkara?',
        description: 'Untuk pemerintah dan korporasi yang membutuhkan bukti, bukan sekadar dashboard. Lihat bagaimana setiap tim memakainya.',
        imageAlt: 'Pratinjau dashboard Jangkara',
        cases: [
          {navTitle: 'Kementerian & Lembaga', title: 'Kementerian & Lembaga', description: 'Intelijen real-time dan historis untuk perumusan kebijakan berbasis bukti.', points: ['Pantau sentimen publik terhadap kebijakan', 'Evaluasi hasil program', 'Antisipasi krisis sejak dini'], image: '/images/products/audience/jangkara-ministries-agencies.webp'},
          {navTitle: 'Lembaga Legislatif', title: 'Lembaga Legislatif', description: 'Bukti untuk penyusunan undang-undang dan komunikasi publik, didukung analisis yang dikurasi manusia.', points: ['Ukur sentimen publik terhadap kebijakan', 'Data kuantitatif dengan interpretasi kualitatif', 'Landasan kuat untuk kebijakan berbasis bukti'], image: '/images/products/audience/jangkara-legislative-bodies.webp'},
          {navTitle: 'Pemerintah Daerah', title: 'Pemerintah Daerah', description: 'Intelijen real-time dan historis untuk pemerintah daerah dan masyarakat yang dilayaninya.', points: ['Pantau sentimen publik terhadap kebijakan daerah', 'Evaluasi hasil program berbasis data', 'Antisipasi isu dan krisis lokal'], image: '/images/products/audience/jangkara-local-authorities.webp'},
          {navTitle: 'Korporasi', title: 'Korporasi', description: 'Pahami tren pasar, bandingkan kompetitor, dan kelola reputasi perusahaan dengan insight yang dapat ditindaklanjuti.', points: ['Pahami tren pasar', 'Bandingkan kompetitor', 'Pertajam strategi untuk peluncuran dan krisis'], image: '/images/products/audience/jangkara-corporations.webp'},
        ],
      },
      family: {
        titleLines: ['Lebih suka memantau sendiri?'],
        description: 'Laporan Jangkara diriset dan ditulis oleh tim kami. Perlu mengikuti isu Anda setiap hari? Jelajahi produk Binokular lainnya.',
      },
      cta: {
        title: 'Ubah data terverifikasi menjadi keputusan',
        description: 'Sampaikan pertanyaan Anda. Tim riset kami akan menyusun laporan di sekitarnya.',
        primary: 'Konsultasi dengan Tim Kami',
        secondary: 'Lihat Contoh Laporan',
      },
    },
  },
};
