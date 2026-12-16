import type {Product} from '@/types/product';

export const newstensity: Product = {
  slug: 'newstensity',
  name: 'Newstensity',
  visual: '/images/products/product-newstensity.webp',
  heroGradient: 'linear-gradient(115deg,#2564bd,#143a75)',
  content: {
    en: {
      category: 'AI News Monitoring',
      description: 'Fast, AI-powered news monitoring. Track online, print, TV, and radio coverage in one dashboard, with a service that scales with your needs.',
      coverage: ['Newspapers', 'Magazines', 'Tabloids', 'Online Portals', 'Radio', 'Television', 'X (Twitter)', 'Facebook', 'Instagram', 'TikTok', 'Threads', 'LinkedIn'],
      hero: {cta: 'Start Monitoring Now', alert: '#YourBrand in headlines', exportLabel: 'Export Report'},
      difference: {
        headline: [{text: 'Generic AI reads text.'}, {text: '', accent: 'Newstensity reads the issue.'}],
        description: 'Newstensity runs on AI trained on massive news datasets, so it understands headlines, quotes, and media context. You get sharper insight in less time, without the cost of a full analyst team.',
        metrics: [
          {value: '12,000+', label: 'Online media', detail: 'National, regional, and international news portals.', icon: 'infinity'},
          {value: '185', label: 'Print Sources', detail: '126 newspapers, 54 magazines, and 5 tabloids.', icon: 'grid'},
          {value: '34', label: 'TV & radio channels', detail: 'Electronic media monitored alongside print and online.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Smarter monitoring, lower cost',
        description: 'Staying updated is overwhelming. Newstensity automates news monitoring, so your team spends less time clipping and more time acting on insight.',
        cards: [
          {title: 'Auto-tagged by news-trained AI', description: 'Every article is tagged with rich metadata (sentiment, spokespeople, and quotes), so key voices and tone are captured accurately.', icon: 'trend', tone: 'dark'},
          {title: 'News database since 2013', description: 'Compare periods and spot long-term trends across years of coverage.', icon: 'chart', tags: ['2013', '2020', 'Today']},
          {title: 'Real-time coverage', description: 'New articles land in your dashboard as soon as they are published.', icon: 'live'},
          {title: 'Early warning & ESG', description: 'Catch crisis signals before they peak, and see ESG issues from outside the company.', icon: 'users', tone: 'red'},
          {title: 'Competitor coverage', description: 'See how the media covers your brand next to your competitors.', icon: 'chart'},
          {title: 'Data reports', description: 'Brand reputation, consumer habits, audience preferences, and competitor analysis in one report.', icon: 'file'},
        ],
      },
      process: {
        title: 'From Data to Insight',
        description: 'Newstensity continuously gathers relevant media data and structures it, so you see the story behind the coverage.',
        steps: [
          {title: 'Set your keywords', description: 'Define the brands, competitors, people, or issues to follow across all media.', tags: ['#topic', '@competitor', '#keyword', '"product launch"', '#ceoName'], visual: 'tracking-list'},
          {title: 'AI processing & tagging', description: 'News-trained AI analyzes articles from online, print, TV, and radio, then automatically identifies sentiment, spokespeople, and quotes.', tags: ['Positive', 'Neutral', 'Negative'], visual: 'ai-processing', visualLabel: 'AI processing'},
          {title: 'Measure & visualize', description: 'Dashboards and reports turn monitored coverage into clear metrics your team can review and share. Export reports in PDF, PPT, Excel, or Word.', tags: [], visual: 'export-report'},
        ],
      },
      audience: {
        title: 'Who can use Newstensity?',
        description: 'For corporations, startups, and researchers who need news insight without the heavy price tag. See how each team uses it.',
        imageAlt: 'Newstensity dashboard preview',
        cases: [
          {navTitle: 'Corporate Communications', title: 'Corporate Communications', description: 'Never miss a media moment. Protect your brand and outpace competitors with real-time coverage and AI-powered insights.', points: ['Real-time coverage across news, TV, radio, and social', 'AI tags sentiment, spokespeople, and quotes', 'Live updates to spot crisis topics early'], image: '/images/products/audience/newstensity-corporate-communications.webp'},
          {navTitle: 'Startups & Growing Businesses', title: 'Startups & Growing Businesses', description: 'Get comprehensive media insight while saving time and reducing costs.', points: ['Automated monitoring saves time and effort', 'Track brand and competitor mentions', 'Focus on strategy, not data collection'], image: '/images/products/audience/newstensity-startups.webp'},
          {navTitle: 'Researchers & Academics', title: 'Researchers & Academics', description: 'Go beyond raw data with AI-analyzed news and social media archives for reliable research.', points: ['Comprehensive news and social media archives', 'Studies on communication, public opinion, and industry trends', 'Insights analyzed by AI, ready to explore'], image: '/images/products/audience/newstensity-researchers.webp'},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Turn insights into action by finding what drives engagement, so you can sharpen campaigns and maximize ROI.', points: ['Follow social media trends and influencer impact', 'Compare coverage with competitors', 'Track sentiment and share of voice'], image: '/images/products/audience/newstensity-marketing-brand.webp'},
          {navTitle: 'PR & Agency', title: 'PR & Agency', description: 'Prove your PR impact with advanced analytics while Newstensity tracks every media mention.', points: ['Every media mention tracked automatically', 'Sentiment analyzed automatically', 'Reports ready to share in PDF, PPT, Excel, or Word'], image: '/images/products/audience/newstensity-pr-agency.webp'},
        ],
      },
      family: {
        titleLines: ['Need more than news?', 'Complete the picture.'],
        description: 'Pair Newstensity with social listening or expert research. Same team, same dashboard experience, one partner for every media question.',
      },
      cta: {
        title: 'Know what the news says about your brand, every day',
        description: 'Try Newstensity free and get your first coverage report from real headlines.',
        primary: 'Start Free Trial',
        secondary: 'Talk to Sales',
      },
    },
    id: {
      category: 'Pemantauan Berita Berbasis AI',
      description: 'Pemantauan berita cepat berbasis AI. Pantau pemberitaan media daring, cetak, TV, dan radio dalam satu dashboard, dengan layanan yang menyesuaikan kebutuhan Anda.',
      coverage: ['Surat Kabar', 'Majalah', 'Tabloid', 'Portal Daring', 'Radio', 'Televisi', 'X (Twitter)', 'Facebook', 'Instagram', 'TikTok', 'Threads', 'LinkedIn'],
      hero: {cta: 'Mulai Pantau Sekarang', alert: '#MerekAnda di berita utama', exportLabel: 'Ekspor Laporan'},
      difference: {
        headline: [{text: 'AI umum membaca teks.'}, {text: '', accent: 'Newstensity memahami isunya.'}],
        description: 'Newstensity memakai AI yang dilatih dengan data berita berskala besar untuk memproses judul, kutipan, dan konteks media dengan cepat. Dapatkan insight tepat waktu tanpa biaya satu tim analis penuh.',
        metrics: [
          {value: '12,000+', label: 'Media daring', detail: 'Portal berita nasional, regional, dan internasional.', icon: 'infinity'},
          {value: '185', label: 'Sumber cetak', detail: '126 surat kabar, 54 majalah, dan 5 tabloid.', icon: 'grid'},
          {value: '34', label: 'Kanal TV & radio', detail: 'Media elektronik dipantau bersama media cetak dan daring.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Pemantauan lebih cerdas, biaya lebih rendah',
        description: 'Mengikuti berita itu melelahkan. Newstensity mengotomatisasi pemantauan berita, sehingga tim Anda lebih sedikit mengkliping dan lebih banyak bertindak berdasarkan insight.',
        cards: [
          {title: 'Ditandai otomatis oleh AI terlatih berita', description: 'Setiap artikel diberi metadata kaya (sentimen, narasumber, dan kutipan), sehingga suara kunci dan nada pemberitaan tertangkap akurat.', icon: 'trend', tone: 'dark'},
          {title: 'Database berita sejak 2013', description: 'Bandingkan periode dan temukan tren jangka panjang dari pemberitaan bertahun-tahun.', icon: 'chart', tags: ['2013', '2020', 'Kini']},
          {title: 'Pemberitaan real-time', description: 'Artikel baru masuk ke dashboard Anda begitu dipublikasikan.', icon: 'live'},
          {title: 'Peringatan dini & ESG', description: 'Tangkap sinyal krisis sebelum memuncak, dan lihat isu ESG dari sudut pandang luar perusahaan.', icon: 'users', tone: 'red'},
          {title: 'Pemberitaan kompetitor', description: 'Lihat bagaimana media memberitakan brand Anda dibanding kompetitor.', icon: 'chart'},
          {title: 'Laporan data', description: 'Reputasi brand, kebiasaan konsumen, preferensi audiens, dan analisis kompetitor dalam satu laporan.', icon: 'file'},
        ],
      },
      process: {
        title: 'Dari Data menjadi Insight',
        description: 'Newstensity terus mengumpulkan data media yang relevan dan menyusunnya, sehingga Anda melihat cerita di balik pemberitaan.',
        steps: [
          {title: 'Tentukan kata kunci', description: 'Tentukan brand, kompetitor, tokoh, atau isu yang ingin diikuti di seluruh media.', tags: ['#topik', '@kompetitor', '#katakunci', '"peluncuran produk"', '#namaCEO'], visual: 'tracking-list'},
          {title: 'Pemrosesan & pelabelan oleh AI', description: 'AI yang dilatih dengan data berita menganalisis artikel dari media daring, cetak, TV, dan radio, lalu otomatis mengidentifikasi sentimen, narasumber, dan kutipan.', tags: ['Positif', 'Netral', 'Negatif'], visual: 'ai-processing', visualLabel: 'AI memproses berita'},
          {title: 'Ukur & visualisasikan', description: 'Dashboard dan laporan mengubah pemberitaan yang dipantau menjadi metrik jelas yang bisa ditinjau dan dibagikan tim Anda. Ekspor laporan dalam PDF, PPT, Excel, atau Word.', tags: [], visual: 'export-report'},
        ],
      },
      audience: {
        title: 'Siapa yang dapat menggunakan Newstensity?',
        description: 'Untuk korporasi, startup, dan peneliti yang butuh insight berita tanpa biaya besar. Lihat bagaimana setiap tim memakainya.',
        imageAlt: 'Pratinjau dashboard Newstensity',
        cases: [
          {navTitle: 'Komunikasi Korporat', title: 'Komunikasi Korporat', description: 'Jangan lewatkan momen media. Lindungi brand dan ungguli kompetitor dengan pemberitaan real-time dan insight berbasis AI.', points: ['Pemberitaan real-time di berita, TV, radio, dan media sosial', 'AI menandai sentimen, narasumber, dan kutipan', 'Pembaruan langsung untuk mendeteksi topik krisis sejak dini'], image: '/images/products/audience/newstensity-corporate-communications.webp'},
          {navTitle: 'Startup & Bisnis Berkembang', title: 'Startup & Bisnis Berkembang', description: 'Dapatkan insight media yang komprehensif sambil menghemat waktu dan biaya.', points: ['Pemantauan otomatis menghemat waktu dan tenaga', 'Pantau penyebutan brand dan kompetitor', 'Fokus pada strategi, bukan pengumpulan data'], image: '/images/products/audience/newstensity-startups.webp'},
          {navTitle: 'Peneliti & Akademisi', title: 'Peneliti & Akademisi', description: 'Lebih dari data mentah: arsip berita dan media sosial yang dianalisis AI untuk riset yang andal.', points: ['Arsip berita dan media sosial yang komprehensif', 'Studi komunikasi, opini publik, dan tren industri', 'Insight yang dianalisis AI, siap dieksplorasi'], image: '/images/products/audience/newstensity-researchers.webp'},
          {navTitle: 'Marketing & Brand', title: 'Marketing & Brand', description: 'Ubah insight menjadi aksi dengan menemukan pemicu engagement, agar kampanye lebih tajam dan ROI maksimal.', points: ['Ikuti tren media sosial dan dampak influencer', 'Bandingkan pemberitaan dengan kompetitor', 'Pantau sentimen dan share of voice'], image: '/images/products/audience/newstensity-marketing-brand.webp'},
          {navTitle: 'PR & Agensi', title: 'PR & Agensi', description: 'Buktikan dampak PR dengan analitik lanjutan, sementara Newstensity melacak setiap penyebutan di media.', points: ['Setiap penyebutan di media dilacak otomatis', 'Sentimen dianalisis otomatis', 'Laporan siap dibagikan dalam PDF, PPT, Excel, atau Word'], image: '/images/products/audience/newstensity-pr-agency.webp'},
        ],
      },
      family: {
        titleLines: ['Butuh lebih dari berita?', 'Lengkapi gambarannya.'],
        description: 'Padukan Newstensity dengan social listening atau riset pakar. Tim yang sama, pengalaman dashboard yang sama, satu mitra untuk semua kebutuhan media.',
      },
      cta: {
        title: 'Ketahui apa kata berita tentang brand Anda, setiap hari',
        description: 'Coba Newstensity gratis dan dapatkan laporan pemberitaan pertama dari berita nyata.',
        primary: 'Mulai Uji Coba Gratis',
        secondary: 'Hubungi Sales',
      },
    },
  },
};
