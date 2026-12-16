import type {Product} from '@/types/product';

export const socindex: Product = {
  slug: 'socindex',
  name: 'Socindex',
  visual: '/images/products/product-socindex.webp',
  heroGradient: 'linear-gradient(115deg,#ba242d,#5b171d)',
  content: {
    en: {
      category: 'Social Media Monitoring',
      description: 'Know what social media really says about your brand. Every mention, every platform, and what it means for you, in one dashboard.',
      coverage: ['X (Twitter)', 'Facebook', 'Instagram', 'Threads', 'TikTok', 'YouTube', 'LinkedIn', 'Blogs', 'Forums', 'Google Reviews'],
      hero: {cta: 'Start Monitoring Now', alert: '#YourBrand trending', exportLabel: 'Export Report'},
      difference: {
        headline: [
          {text: 'Data without humans is', accent: 'just numbers.'},
          {text: 'Humans without data are', accent: 'just guessing.'},
        ],
        description: 'Socindex blends fast AI analysis with human expertise. AI detects trends and sentiment, and our analysts verify the accuracy. You get the best of both: technology and judgment.',
        metrics: [
          {value: 'Unlimited', label: 'Keywords, accounts, hashtags', detail: 'Stream data by account, keyword, and hashtag. No quota to manage.', icon: 'infinity'},
          {value: '10', label: 'Platforms, one dashboard', detail: 'X, Facebook, Instagram, Threads, TikTok, YouTube, LinkedIn, blogs, forums, Google Reviews.', icon: 'grid'},
          {value: '24/7', label: 'Real-time coverage', detail: 'Never miss important conversations. The dashboard is accessible any time.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Comprehensive coverage, actionable insight',
        description: 'Socindex tracks every major platform around the clock and turns the noise into reports you can act on, whether it is brand reputation, competitor buzz, or campaign feedback.',
        cards: [
          {title: 'Accurate sentiment, AI + NLP', description: 'Our in-house AI and NLP label every piece of data as positive, neutral, or negative, and then analysts check the edge cases.', icon: 'trend', tone: 'dark'},
          {title: 'Stream by account, keyword, hashtag', description: 'Register as many as you need. There is no quota to manage.', icon: 'chart', tags: ['#yourbrand', '@competitor', '"product launch"']},
          {title: 'Real-time, 24/7', description: 'One dashboard your whole team can open any time, from any device.', icon: 'live'},
          {title: 'Influencer database', description: 'Find nano, micro, and mega influencers who already talk about your industry.', icon: 'users', tone: 'red'},
          {title: 'Social Networking', description: 'Discover the people and communities shaping the conversation around your brand.', icon: 'chart'},
          {title: 'Custom, actionable reports', description: 'Reports shaped around your questions, reviewed by analysts before they reach you.', icon: 'file'},
        ],
      },
      process: {
        title: 'The Socindex Method',
        description: 'We cast a wide net over every major platform, then refine the results, so you get a global view of the conversation.',
        steps: [
          {title: 'Choose what to track', description: 'Set your keywords, hashtags, accounts, or topics. Add as many as your team needs.', tags: ['yourbrand', '@competitor', '#campaign2026', '+ Add keyword'], visual: 'tracking-list'},
          {title: 'Collect & label', description: 'AI processes mentions from 10+ platforms and automatically classifies each conversation by sentiment in real time.', tags: ['Positive', 'Neutral', 'Negative'], visual: 'ai-processing'},
          {title: 'Verify & report', description: 'Analysts refine the results and deliver custom reports on reputation, competitors, and campaigns. Export reports in Excel, PDF, or PowerPoint.', tags: [], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Who can use Socindex?',
        description: 'For corporations and brands that want to stay ahead of public perception. See how each team uses Socindex.',
        imageAlt: 'Socindex dashboard preview',
        cases: [
          {navTitle: 'Campaign & Marketing Teams', title: 'Campaign & Marketing Teams', description: 'Boost your marketing ROI by tracking audience reactions, engagement, and trends to refine messaging and targeting.', points: ['Follow campaign keywords and hashtags in real time', 'Track audience reactions and engagement', 'Spot influencers driving the conversation'], image: '/images/products/audience/socindex-campaign-marketing.webp'},
          {navTitle: 'Social Media Strategists', title: 'Social Media Strategists', description: 'See which conversations gain momentum and which voices drive them, across 10+ platforms in one dashboard.', points: ['AI-labeled sentiment, verified by human experts', 'Track conversation spikes and top authors', 'Monitor 10+ platforms from one dashboard'], image: '/images/products/audience/socindex-social-strategists.webp'},
          {navTitle: 'Researchers & Analysts', title: 'Researchers & Analysts', description: 'Rich, real-time social media data for studying opinions, trends, and behavior, vetted by both AI and human experts.', points: ['Real-time data from 10+ platforms', 'Study opinions, trends, and behavior', 'Data vetted by AI and human experts'], image: '/images/products/audience/socindex-researchers-analysts.webp'},
          {navTitle: 'PR & Crisis Teams', title: 'PR & Crisis Teams', description: 'Monitor media buzz and social chatter in real time, measure campaign impact, and detect potential crises early.', points: ['Real-time monitoring of social conversations', 'Identify influencers driving the conversation', 'Detect potential crises before they escalate'], image: '/images/products/audience/socindex-pr-crisis.webp'},
        ],
      },
      family: {
        titleLines: ['Need more than social?', 'Complete the picture.'],
        description: 'Pair Socindex with news monitoring or expert research. Same team, same dashboard experience, one partner for every media question.',
      },
      cta: {
        title: 'See what people say about your brand, starting today',
        description: 'Try Socindex free and get your first report from real conversations.',
        primary: 'Start Free Trial',
        secondary: 'Talk to Sales',
      },
    },
    id: {
      category: 'Pemantauan Media Sosial',
      description: 'Ketahui apa yang sebenarnya dikatakan media sosial tentang brand Anda. Setiap penyebutan, setiap platform, dan artinya bagi Anda, dalam satu dashboard.',
      coverage: ['X (Twitter)', 'Facebook', 'Instagram', 'Threads', 'TikTok', 'YouTube', 'LinkedIn', 'Blog', 'Forum', 'Ulasan Google'],
      hero: {cta: 'Mulai Pantau Sekarang', alert: '#MerekAnda trending', exportLabel: 'Ekspor Laporan'},
      difference: {
        headline: [
          {text: 'Data tanpa manusia hanyalah', accent: 'angka.'},
          {text: 'Manusia tanpa data hanyalah', accent: 'menebak.'},
        ],
        description: 'Socindex memadukan analisis AI yang cepat dengan keahlian manusia. AI mendeteksi tren dan sentimen, dan analis kami memverifikasi akurasinya. Anda mendapat yang terbaik dari keduanya: teknologi dan penilaian.',
        metrics: [
          {value: 'Tanpa batas', label: 'Kata kunci, akun, hashtag', detail: 'Pantau data per akun, kata kunci, dan hashtag. Tanpa kuota yang perlu diatur.', icon: 'infinity'},
          {value: '10', label: 'Platform, satu dashboard', detail: 'X, Facebook, Instagram, Threads, TikTok, YouTube, LinkedIn, blog, forum, Ulasan Google.', icon: 'grid'},
          {value: '24/7', label: 'Pemantauan real-time', detail: 'Tak ada percakapan penting yang terlewat. Dashboard dapat diakses kapan saja.', icon: 'clock'},
        ],
      },
      features: {
        title: 'Cakupan menyeluruh, insight yang dapat ditindaklanjuti',
        description: 'Socindex memantau setiap platform utama sepanjang waktu dan mengubah keramaian menjadi laporan yang bisa ditindaklanjuti, baik soal reputasi brand, buzz kompetitor, maupun umpan balik kampanye.',
        cards: [
          {title: 'Sentimen akurat, AI + NLP', description: 'AI dan NLP buatan kami melabeli setiap data sebagai positif, netral, atau negatif, lalu analis memeriksa kasus-kasus yang meragukan.', icon: 'trend', tone: 'dark'},
          {title: 'Pantau per akun, kata kunci, hashtag', description: 'Daftarkan sebanyak yang Anda butuhkan. Tidak ada kuota yang perlu diatur.', icon: 'chart', tags: ['#merekanda', '@kompetitor', '"peluncuran produk"']},
          {title: 'Real-time, 24/7', description: 'Satu dashboard yang bisa dibuka seluruh tim kapan saja, dari perangkat apa pun.', icon: 'live'},
          {title: 'Database influencer', description: 'Temukan influencer nano, mikro, dan mega yang sudah membicarakan industri Anda.', icon: 'users', tone: 'red'},
          {title: 'Social Networking', description: 'Temukan orang dan komunitas yang membentuk percakapan seputar brand Anda.', icon: 'chart'},
          {title: 'Laporan khusus yang dapat ditindaklanjuti', description: 'Laporan yang disusun sesuai pertanyaan Anda, ditinjau analis sebelum sampai kepada Anda.', icon: 'file'},
        ],
      },
      process: {
        title: 'Metode Socindex',
        description: 'Kami menebar jaring luas di setiap platform utama, lalu menyaring hasilnya, sehingga Anda mendapat gambaran menyeluruh tentang percakapan.',
        steps: [
          {title: 'Pilih yang dipantau', description: 'Tentukan kata kunci, hashtag, akun, atau topik. Tambahkan sebanyak yang dibutuhkan tim Anda.', tags: ['merekanda', '@kompetitor', '#kampanye2026', '+ Tambah kata kunci'], visual: 'tracking-list'},
          {title: 'Kumpulkan & beri label', description: 'AI memproses penyebutan dari 10+ platform dan secara otomatis mengklasifikasikan setiap percakapan berdasarkan sentimen secara real-time.', tags: ['Positif', 'Netral', 'Negatif'], visual: 'ai-processing'},
          {title: 'Verifikasi & laporkan', description: 'Analis menyempurnakan hasil dan menyajikan laporan khusus tentang reputasi, kompetitor, dan kampanye. Ekspor laporan dalam Excel, PDF, atau PowerPoint.', tags: [], visual: 'verified-report'},
        ],
      },
      audience: {
        title: 'Siapa yang dapat menggunakan Socindex?',
        description: 'Untuk korporasi dan brand yang ingin selangkah lebih maju dari persepsi publik. Lihat bagaimana setiap tim memakai Socindex.',
        imageAlt: 'Pratinjau dashboard Socindex',
        cases: [
          {navTitle: 'Tim Kampanye & Marketing', title: 'Tim Kampanye & Marketing', description: 'Tingkatkan ROI marketing dengan memantau reaksi audiens, engagement, dan tren untuk menyempurnakan pesan dan targeting.', points: ['Ikuti kata kunci dan hashtag kampanye secara real-time', 'Pantau reaksi audiens dan engagement', 'Temukan influencer yang menggerakkan percakapan'], image: '/images/products/audience/socindex-campaign-marketing.webp'},
          {navTitle: 'Social Media Strategist', title: 'Social Media Strategist', description: 'Lihat percakapan mana yang menguat dan siapa yang menggerakkannya, di 10+ platform dalam satu dashboard.', points: ['Sentimen berlabel AI, diverifikasi pakar manusia', 'Pantau lonjakan percakapan dan penulis teratas', 'Pantau 10+ platform dari satu dashboard'], image: '/images/products/audience/socindex-social-strategists.webp'},
          {navTitle: 'Peneliti & Analis', title: 'Peneliti & Analis', description: 'Data media sosial real-time yang kaya untuk mempelajari opini, tren, dan perilaku, diperiksa oleh AI sekaligus pakar manusia.', points: ['Data real-time dari 10+ platform', 'Pelajari opini, tren, dan perilaku', 'Data diperiksa AI dan pakar manusia'], image: '/images/products/audience/socindex-researchers-analysts.webp'},
          {navTitle: 'Tim PR & Krisis', title: 'Tim PR & Krisis', description: 'Pantau buzz media dan percakapan sosial secara real-time, ukur dampak kampanye, dan deteksi potensi krisis sejak dini.', points: ['Pemantauan percakapan sosial secara real-time', 'Identifikasi influencer yang menggerakkan percakapan', 'Deteksi potensi krisis sebelum membesar'], image: '/images/products/audience/socindex-pr-crisis.webp'},
        ],
      },
      family: {
        titleLines: ['Butuh lebih dari media sosial?', 'Lengkapi gambarannya.'],
        description: 'Padukan Socindex dengan pemantauan berita atau riset pakar. Tim yang sama, pengalaman dashboard yang sama, satu mitra untuk semua kebutuhan media.',
      },
      cta: {
        title: 'Lihat apa kata orang tentang brand Anda, mulai hari ini',
        description: 'Coba Socindex gratis dan dapatkan laporan pertama dari percakapan nyata.',
        primary: 'Mulai Uji Coba Gratis',
        secondary: 'Hubungi Sales',
      },
    },
  },
};
