import {getLocalized} from '@/lib/locale';

export const featuredInsightSlug = 'indonesias-asset-forfeiture-law-and-the-trust-gap-online';

export type InsightSentimentKey = 'negative' | 'neutral' | 'positive';

export const insightArticle = {
  slug: featuredInsightSlug,
  year: '2026',
  month: '11',
  day: '20',
  category: 'Law & Politics',
  readTime: '6 min read',
  date: 'Nov 20, 2026',
  author: 'Binokular Analyst Team',
  hashtag: '#RUUPerampasanAset',
  mentions: '18,240',
  growth: '212%',
  peakPerDay: '4,180',
  sentiment: [
    {key: 'negative', value: 62, color: '#b3222a'},
    {key: 'neutral', value: 27, color: '#8e8e91'},
    {key: 'positive', value: 11, color: '#e8b6bb'},
  ],
  chart: [18, 19, 18, 20, 19, 22, 30, 70, 61, 56, 58, 55, 57, 56],
  tags: ['#AssetForfeitureLaw', '#DPR', 'Public Trust', 'Sentiment'],
  content: {
    en: {
      title: "Indonesia’s Asset Forfeiture Law and the Trust Gap Online",
      description: 'The House passed the Asset Forfeiture Law on 19 November 2026. Online, the public answered with suspicion rather than applause. We traced where that trust gap comes from, and what it means for institutions that need public confidence.',
      published: 'Published Nov 20, 2026 · Updated Nov 21, 2026',
      chartCaption: 'Mention volume and sentiment for #RUUPerampasanAset, Nov 13–20, 2026. Source: Binokular (Socindex + Newstensity). Illustrative data.',
      chartPeak: 'Nov 19 · Law passed',
      chartAriaLabel: 'Mentions increased sharply after the law passed',
      snapshot: {
        ariaLabel: 'Public conversation summary about the Asset Forfeiture Law',
        eyebrow: 'Public conversation snapshot',
        headline: 'Attention rose after the law passed',
        period: 'Nov 13–20, 2026 · Source: Binokular',
      },
      stats: [
        {value: '18,240', label: 'mentions in 7 days'},
        {value: '62%', label: 'negative sentiment'},
        {value: '3.4×', label: 'volume vs. last week'},
      ],
      lead: 'Support for seizing assets from corruption cases is not new. What changed this week was the mood around who gets to decide. Within a day of the plenary vote, the conversation moved from the law itself to the people enforcing it.',
      sections: [
        {id: 'what-happened', title: 'What happened', paragraphs: ['On 19 November 2026, the House of Representatives passed the Asset Forfeiture Law. News outlets framed it as a long-awaited step against corruption. On social media, the first reactions were mixed, and by the next morning most of the volume carried a critical tone.', 'Mentions of the bill rose more than threefold compared with the previous week. The spike was driven less by news shares and more by short commentary on X and TikTok, where users questioned oversight and the risk of misuse.']},
        {
          id: 'trust-gap',
          title: 'Where the trust gap comes from',
          paragraphs: ['Three themes dominated the critical conversation: who decides which assets are seized, whether the process can be appealed, and whether the law could be used against political opponents. Each theme was amplified by a handful of high-reach accounts, then echoed by ordinary users.'],
          quote: '“Support for the idea is high. Trust in who gets to use it is not. That gap is where the conversation lives.”',
          platformSentiment: {
            title: 'Negative sentiment by platform',
            note: 'Illustrative data',
            rows: [{name: 'X (Twitter)', value: 71}, {name: 'TikTok', value: 66}, {name: 'Instagram', value: 54}, {name: 'Online news', value: 38}],
          },
        },
        {id: 'what-to-watch', title: 'What brands and institutions should watch', bullets: ['Expect follow-up spikes when the first seizures are announced. Prepare a plain-language explainer before then.', 'Watch for misinformation about who can be targeted. Early correction keeps it from hardening into belief.', 'Track sentiment by platform, not only in total. The tone on X and TikTok moved first and moved furthest.']},
      ],
      sidebarCta: {
        title: 'Monitor this issue for your brand',
        description: 'See how the conversation around your organization moves, in real time, with the tools behind this analysis.',
      },
    },
    id: {
      title: 'UU Perampasan Aset dan Kesenjangan Kepercayaan di Ruang Digital',
      description: 'DPR mengesahkan Undang-Undang Perampasan Aset pada 19 November 2026. Di ruang digital, publik merespons dengan kecurigaan, bukan dukungan. Kami menelusuri penyebab kesenjangan kepercayaan tersebut dan dampaknya bagi institusi yang membutuhkan kepercayaan publik.',
      published: 'Terbit 20 Nov 2026 · Diperbarui 21 Nov 2026',
      chartCaption: 'Volume pemberitaan dan sentimen untuk #RUUPerampasanAset, 13–20 Nov 2026. Sumber: Binokular (Socindex + Newstensity). Data ilustratif.',
      chartPeak: '19 Nov · UU disahkan',
      chartAriaLabel: 'Jumlah penyebutan naik tajam setelah UU disahkan',
      snapshot: {
        ariaLabel: 'Ringkasan percakapan publik tentang RUU Perampasan Aset',
        eyebrow: 'Ringkasan percakapan publik',
        headline: 'Perhatian meningkat setelah pengesahan UU',
        period: '13–20 Nov 2026 · Sumber: Binokular',
      },
      stats: [
        {value: '18.240', label: 'penyebutan dalam 7 hari'},
        {value: '62%', label: 'sentimen negatif'},
        {value: '3,4×', label: 'volume dibanding pekan lalu'},
      ],
      lead: 'Dukungan terhadap perampasan aset hasil tindak pidana korupsi bukan hal baru. Pekan ini, percakapan beralih pada pihak yang berwenang mengambil keputusan. Sehari setelah pemungutan suara dalam rapat paripurna, pembahasan bergeser dari isi undang-undang ke pihak yang akan menjalankannya.',
      sections: [
        {id: 'what-happened', title: 'Apa yang terjadi', paragraphs: ['Pada 19 November 2026, DPR mengesahkan Undang-Undang Perampasan Aset. Media menyebutnya sebagai langkah yang telah lama dinantikan dalam upaya pemberantasan korupsi. Di media sosial, tanggapan awal beragam. Keesokan paginya, sebagian besar percakapan bernada kritis.', 'Jumlah penyebutan RUU meningkat lebih dari tiga kali lipat dibandingkan pekan sebelumnya. Lonjakan ini terutama dipicu komentar singkat di X dan TikTok yang mempertanyakan pengawasan serta risiko penyalahgunaan.']},
        {
          id: 'trust-gap',
          title: 'Sumber kesenjangan kepercayaan',
          paragraphs: ['Tiga tema mendominasi percakapan kritis: siapa yang menentukan aset yang disita, apakah keputusan penyitaan dapat digugat, dan apakah undang-undang ini dapat digunakan terhadap lawan politik. Sejumlah akun dengan jangkauan luas mengangkat tema-tema tersebut, lalu pengguna lain turut membahasnya.'],
          quote: '“Dukungan terhadap idenya cukup tinggi. Kepercayaan kepada pihak yang menjalankannya belum. Kesenjangan itu terlihat jelas dalam percakapan publik.”',
          platformSentiment: {
            title: 'Sentimen negatif per platform',
            note: 'Data ilustratif',
            rows: [{name: 'X (Twitter)', value: 71}, {name: 'TikTok', value: 66}, {name: 'Instagram', value: 54}, {name: 'Berita online', value: 38}],
          },
        },
        {id: 'what-to-watch', title: 'Hal yang perlu dipantau institusi dan merek', bullets: ['Antisipasi lonjakan percakapan saat penyitaan pertama diumumkan. Siapkan penjelasan dengan bahasa sederhana.', 'Pantau informasi keliru tentang pihak yang dapat menjadi sasaran. Koreksi sejak dini membantu mencegah informasi tersebut dipercaya.', 'Pantau sentimen di setiap platform, bukan hanya jumlah keseluruhan. Perubahan percakapan di X dan TikTok muncul lebih awal dan lebih tajam.']},
      ],
      sidebarCta: {
        title: 'Pantau isu ini untuk merek Anda',
        description: 'Lihat perkembangan percakapan tentang organisasi Anda secara waktu nyata.',
      },
    },
  },
  related: [
    {title: "ICW’s Findings on Raffi Ahmad: What Are Netizens Questioning?", category: 'Law & Politics', date: 'Nov 13, 2026', readTime: '5 min read', description: 'ICW flagged influencer service contracts. Here is what netizens kept asking about.', mentions: '24.7K mentions'},
    {title: 'October 28 Protest Media Coverage: From Order to Chaos', category: 'Law & Politics', date: 'Oct 30, 2026', readTime: '8 min read', description: 'How coverage of the #IndonesiaSadar protest shifted tone within a single day.', mentions: '31.5K mentions'},
    {title: 'Downgrade Lifestyle: Indonesia’s Real Economic Signal', category: 'Business & Economy', date: 'Oct 9, 2026', readTime: '5 min read', description: 'Why a Threads trend about spending less says more than the official numbers.', mentions: '12.1K mentions'},
  ],
} as const;

export const insightArticlePath = `/insight/${insightArticle.year}/${insightArticle.month}/${insightArticle.day}/${featuredInsightSlug}`;

export const insightListingArticles = [
  {category: 'Science & Technology', date: 'Nov 27, 2026', readTime: '7 min read', title: 'What Is Media Monitoring? Definition, How It Works, and Benefits', description: 'How brands and institutions track news and social talk, then turn it into decisions.', mentions: '9.6K mentions'},
  {category: insightArticle.category, date: insightArticle.date, readTime: insightArticle.readTime, title: insightArticle.content.en.title, description: 'The House passed the Asset Forfeiture Law on 19 November. The public answered with suspicion, not applause.', mentions: '18.2K mentions'},
  {category: 'Law & Politics', date: 'Nov 13, 2026', readTime: '5 min read', title: "ICW’s Findings on Raffi Ahmad: What Are Netizens Questioning?", description: 'ICW flagged influencer service contracts. Here is what netizens kept asking about.', mentions: '24.7K mentions'},
  {category: 'Science & Technology', date: 'Nov 6, 2026', readTime: '6 min read', title: 'How AI Agents and Vibe Coding Affect Business in Indonesia', description: 'Building apps by talking to AI is spreading fast. What it means for local businesses.', mentions: '7.3K mentions'},
  {category: 'Law & Politics', date: 'Oct 30, 2026', readTime: '8 min read', title: 'October 28 Protest Media Coverage: From Order to Chaos', description: 'How coverage of the #IndonesiaSadar protest shifted tone within a single day.', mentions: '31.5K mentions'},
  {category: 'Business & Economy', date: 'Oct 9, 2026', readTime: '5 min read', title: 'Downgrade Lifestyle: Indonesia’s Real Economic Signal', description: 'Why a Threads trend about spending less says more than the official numbers.', mentions: '12.1K mentions'},
] as const;

export type InsightListingArticle = {category: string; date: string; readTime: string; title: string; description: string};

export const insightTrendingTags = ['#AssetForfeitureLaw', '#IndonesiaSadar', 'Downgrade Lifestyle', 'AI Agents'] as const;

export const insightListingContent = {
  en: {
    meta: {title: 'Insight & Analysis | Binokular', description: 'Data-driven analysis on the issues, brands, and public conversations shaping Indonesia.'},
    eyebrow: 'INSIGHT & ANALYSIS',
    titleLines: ['Beyond the headlines,', 'into the data'],
    description: 'Data-driven analysis from the Binokular team on the issues, brands, and public figures shaping Indonesia’s news and social media.',
    featured: {title: 'Featured analysis', updated: 'Updated Nov 28, 2026 · New analysis every Friday'},
    mostRead: {eyebrow: 'Trending now', title: 'Most read this week', period: 'Based on readership · Nov 21–28, 2026', seeAll: 'See all articles'},
    cta: {title: 'Turn today’s conversation into your next decision', description: 'Track the issues behind these analyses for your own brand, with the team that wrote them.'},
  },
  id: {
    meta: {title: 'Insight & Analisis | Binokular', description: 'Analisis berbasis data tentang isu, brand, dan percakapan publik di Indonesia.'},
    eyebrow: 'INSIGHT & ANALISIS',
    titleLines: ['Lebih dari sekadar berita,', 'menuju data'],
    description: 'Analisis berbasis data dari tim Binokular tentang isu, brand, dan tokoh publik yang membentuk percakapan di Indonesia.',
    featured: {title: 'Analisis pilihan', updated: 'Diperbarui 28 Nov 2026 · Analisis baru setiap Jumat'},
    mostRead: {eyebrow: 'Sedang tren', title: 'Paling banyak dibaca pekan ini', period: 'Berdasarkan pembaca · 21–28 Nov 2026', seeAll: 'Lihat semua artikel'},
    cta: {title: 'Ubah percakapan hari ini menjadi langkah Anda berikutnya', description: 'Pantau isu di balik analisis ini untuk brand Anda, bersama tim yang menyusunnya.'},
  },
} as const;

const categoryId: Record<string, string> = {
  'Law & Politics': 'Hukum & Politik',
  'Business & Economy': 'Bisnis & Ekonomi',
  'Science & Technology': 'Sains & Teknologi',
};

/** Indonesian title and summary of each listed article, keyed by its English title. */
const articleTextId: Record<string, {title: string; description: string}> = {
  'What Is Media Monitoring? Definition, How It Works, and Benefits': {title: 'Apa Itu Media Monitoring? Pengertian, Cara Kerja, dan Manfaatnya', description: 'Cara brand dan institusi memantau berita dan percakapan sosial, lalu mengubahnya menjadi keputusan.'},
  [insightArticle.content.en.title]: {title: insightArticle.content.id.title, description: 'DPR mengesahkan UU Perampasan Aset pada 19 November. Publik merespons dengan kecurigaan, bukan tepuk tangan.'},
  'ICW’s Findings on Raffi Ahmad: What Are Netizens Questioning?': {title: 'Temuan ICW soal Raffi Ahmad: Apa yang Dipertanyakan Warganet?', description: 'ICW menyoroti kontrak jasa influencer. Inilah yang terus dipertanyakan warganet.'},
  'October 28 Protest Media Coverage: From Order to Chaos': {title: 'Liputan Media Aksi 28 Oktober: Dari Tertib Menjadi Ricuh', description: 'Bagaimana nada pemberitaan aksi #IndonesiaSadar berubah dalam satu hari.'},
  'Downgrade Lifestyle: Indonesia’s Real Economic Signal': {title: 'Downgrade Lifestyle: Sinyal Ekonomi Indonesia yang Sebenarnya', description: 'Mengapa tren hemat di Threads berbicara lebih banyak daripada angka resmi.'},
  'How AI Agents and Vibe Coding Affect Business in Indonesia': {title: 'Dampak AI Agent dan Vibe Coding bagi Bisnis di Indonesia', description: 'Membuat aplikasi dengan mengobrol bersama AI makin meluas. Apa artinya bagi bisnis lokal.'},
};

type ArticleSummary = {category: string; date: string; readTime: string; title: string; description: string};

/** `date` stays in English so it can be sorted; format it with `formatDate` when showing it. */
function localizeArticle<A extends ArticleSummary>(article: A, locale: string): ArticleSummary {
  if (locale !== 'id') return article;
  return {
    ...article,
    ...articleTextId[article.title],
    category: categoryId[article.category] ?? article.category,
    readTime: article.readTime.replace('min read', 'menit baca'),
  };
}

export function getInsightArticles(locale: string): ArticleSummary[] {
  return insightListingArticles.map((article) => localizeArticle(article, locale));
}

/** Language-dependent details of the featured article that are not part of its body. */
export function getInsightArticleMeta(locale: string) {
  const isId = locale === 'id';
  return {
    category: isId ? categoryId[insightArticle.category] : insightArticle.category,
    readTime: isId ? insightArticle.readTime.replace('min read', 'menit baca') : insightArticle.readTime,
    author: isId ? 'Tim Analis Binokular' : insightArticle.author,
    tags: isId ? ['#UUPerampasanAset', '#DPR', 'Kepercayaan Publik', 'Sentimen'] : insightArticle.tags,
    mentions: isId ? '18.240' : insightArticle.mentions,
    peakPerDay: isId ? '4.180' : insightArticle.peakPerDay,
    related: insightArticle.related.map((article) => localizeArticle(article, locale)),
  };
}

export function getInsightListingContent(locale: string) {
  return getLocalized(insightListingContent, locale);
}

export function getInsightArticleContent(locale: string) {
  return getLocalized(insightArticle.content, locale);
}

/** True when the date parts and slug match a published article. */
export function isInsightArticle({year, month, day, slug}: {year: string; month: string; day: string; slug: string}) {
  return year === insightArticle.year && month === insightArticle.month && day === insightArticle.day && slug === featuredInsightSlug;
}
