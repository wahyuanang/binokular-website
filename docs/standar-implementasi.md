# Standar Implementasi — Binokular Web

Panduan ini berlaku untuk semua kode di `src/`. Tujuannya satu: siapa pun yang membuka project ini bisa langsung tahu **di mana** sebuah hal harus ditaruh dan **bagaimana** menulisnya.

Stack: Next.js 16 (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, next-intl, motion.

---

## 1. Struktur folder

```
src/
├── app/                    # HANYA routing: page.tsx, layout.tsx, generateMetadata
│   ├── globals.css
│   └── [locale]/...
├── components/             # Komponen yang dipakai di LEBIH DARI SATU halaman
│   ├── ui/                 # Hasil generate shadcn — jangan diubah besar-besaran
│   ├── layout/             # Navbar, footer, container, floating actions
│   ├── sections/           # Section utuh yang dipakai ulang (testimonials, use cases)
│   ├── icons/              # Ikon custom (SVG) yang tidak ada di lucide
│   └── animations/         # Wrapper animasi motion
├── features/<domain>/      # Komponen KHUSUS satu domain/halaman (home, products, solutions)
├── data/                   # SEMUA konten & data statis (teks produk, menu, kantor, logo)
├── i18n/                   # Routing, request config, file terjemahan (messages/)
├── types/                  # Tipe TypeScript yang dipakai bersama
├── config/                 # Konfigurasi situs (nama, URL)
├── hooks/                  # React hook client yang dipakai ulang (use-copy-to-clipboard)
├── lib/                    # Utilitas murni (cn, getLocalized, buildMetadata)
└── services/               # Pemanggilan API/CMS (nanti)
```

### Aturan penempatan

| Pertanyaan | Taruh di |
|---|---|
| Dipakai di 2 halaman atau lebih? | `components/` |
| Hanya dipakai di satu domain (mis. hanya halaman produk)? | `features/<domain>/` |
| Berupa teks konten, daftar, angka, link, path gambar? | `data/` |
| Label UI pendek yang perlu diterjemahkan (tombol, eyebrow, judul section generik)? | `i18n/messages/{en,id}.json` |
| Bentuk data (type)? | `types/` |
| Logika client (state/efek) yang dipakai 2 komponen atau lebih? | `hooks/use-<nama>.ts` |

---

## 2. Satu file = satu komponen

- Setiap file `.tsx` mengekspor **satu** komponen. Nama file = nama komponen dalam kebab-case.
  `ProductHero` → `product-hero.tsx`.
- Komponen kecil yang hanya dipakai di file itu boleh tetap di file itu **tanpa** `export`.
- Kalau komponen kecil dipakai oleh 2 file atau lebih di domain yang sama, pindahkan ke file sendiri (contoh: `solution-eyebrow.tsx`, `solution-section-heading.tsx`).
- Pengecualian: pasangan compound component yang selalu dipakai bersama (mis. `StaggerContainer` + `StaggerItem`).

### Penamaan di dalam `features/<domain>/`

```
features/products/
├── product-page.tsx              # Template: menyusun semua section, TIDAK ada markup besar
├── product-hero.tsx              # <Domain>Hero
├── product-<nama>-section.tsx    # <Domain><Nama>Section
├── product-icons.ts              # Peta key ikon → komponen lucide
└── product-coverage-marquee.tsx  # Komponen pendukung
```

---

## 3. Halaman dengan banyak varian = 1 template + data per slug

Kalau beberapa halaman punya layout yang sama (produk, solusi, artikel, lowongan), **jangan** buat komponen per halaman. Polanya:

```
data/products/
├── index.ts            # products, productSlugs, getProduct(), getProductContent()
├── bino-premium.ts     # satu file per produk, bentuknya sama persis (type Product)
├── newstensity.ts
├── socindex.ts
└── jangkara.ts

features/products/product-page.tsx    # template tunggal
app/[locale]/product/[slug]/page.tsx  # ambil data → render template
```

Route-nya cukup seperti ini:

```tsx
export function generateStaticParams() {
  return productSlugs.map((slug) => ({slug}));
}

export default async function ProductDetailPage({params}: PageProps<'/[locale]/product/[slug]'>) {
  const {slug, locale} = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductPage product={product} locale={locale} />;
}
```

**Menambah produk baru** = buat `data/products/<slug>.ts` → daftarkan di `data/products/index.ts` → tambahkan slug ke `ProductSlug` di `types/product.ts`. Tidak perlu menyentuh komponen.

**Dilarang** di dalam komponen:

```tsx
// ❌ teks konten dan percabangan per bahasa/per produk di komponen
{isIndonesian ? "Mulai Monitoring" : "Start Monitoring Now"}
{product.slug === "jangkara" ? "linear-gradient(...)" : ...}

// ✅ komponen hanya membaca data
{content.hero.cta}
{product.heroGradient}
```

---

## 4. Konten & bahasa (i18n)

Ada dua tempat untuk teks, dan pembagiannya tegas:

| Jenis teks | Tempat | Contoh |
|---|---|---|
| **Konten** (spesifik per produk/halaman, panjang, terstruktur) | `data/**` dengan field per locale | deskripsi produk, fitur, langkah, use case |
| **Label UI** (sama di banyak tempat, pendek) | `i18n/messages/{en,id}.json` | "Why we're different", "You are here", tombol navbar |

### Konten multi-bahasa di `data/`

```ts
content: {
  en: { ... },   // wajib
  id: { ... },   // opsional — jika tidak ada, otomatis pakai `en`
}
```

Ambil dengan helper, jangan akses `content.en` langsung dan jangan menulis `content[locale === 'id' ? 'id' : 'en']`:

```ts
const content = getProductContent(product, locale);
```

Setiap helper `getXContent()` di `data/` memakai `getLocalized(content, locale)` dari `@/lib/locale`, yang otomatis jatuh ke `en` kalau `id` tidak ada. Contoh: `getInsightListingContent`, `getCareerContent`, `getAboutContent`, `getTrialSubmissionContent`.

**Dilarang** di komponen, `page.tsx`, dan `generateMetadata`:

```tsx
// ❌
const id = locale === 'id';
{id ? 'Bagikan' : 'Share'}
title: locale === 'id' ? 'Karier | Binokular' : 'Careers | Binokular'

// ✅
{t('share')}                         // label UI → messages
title: getCareerContent(locale).metaTitle   // konten & metadata → data
```

`locale === x` hanya boleh untuk **state**, bukan teks, misalnya menandai bahasa yang sedang aktif di language switcher.

### Label UI di messages

- Server component: `const t = await getTranslations('product');`
- Client component: `useTranslations('insight')` (semua pesan sudah dikirim lewat `NextIntlClientProvider` di layout), atau terima teks lewat props dari server component (lihat `features-section.tsx`). Komponen client **tidak perlu** menerima prop `locale` hanya untuk memilih teks.
- Parameter dinamis memakai ICU: `"showing": "Showing {start}–{end} of {total} analyses"` → `t('showing', {start, end, total})`. Jangan menyambung potongan kalimat di JSX.
- Setiap key **wajib ada di `en.json` dan `id.json`**.
- Namespace mengikuti domain: `home.*`, `product.*`, `insight.*`, `navigation.*`, `footer.*`.

---

## 5. Data (`src/data/`)

- Satu file per topik: `navigation.ts`, `company.ts`, `home.ts`, `careers.ts`, `insights.ts`, `placeholder-pages.ts` (teks halaman yang belum jadi).
- Kalau satu topik punya banyak entri besar (produk, solusi), jadikan folder dengan `index.ts`.
- Data wajib bertipe (`: Product`, `readonly Office[]`, atau `as const`).
- Ikon disimpan sebagai **key string** (`icon: 'trend'`), bukan komponen. Peta key → komponen ada di `features/<domain>/<domain>-icons.ts` atau di komponen pemakainya.
- `index.ts` di folder data menyediakan helper: `getX(slug)`, `xSlugs`, `getXContent(x, locale)`.
  - Produk: `getProduct`, `productSlugs`, `getProductContent`.
  - Solusi: `getSolution`, `solutionSlugs`, `getSolutionContent`, `getSolutionsOverview(locale)`. Konten solusi juga berbentuk `{en, id?}` seperti produk; bagian yang sama untuk semua solusi ada di `data/solutions/shared-content.ts`.
- File data **tidak boleh** import dari `components/` atau `features/`.

---

## 6. Server vs client component

- Default: **server component** (tanpa directive).
- Tambahkan `"use client"` hanya untuk komponen yang butuh state, efek, event handler, atau animasi motion (carousel, marquee, accordion, dropdown).
- Jaga komponen client tetap kecil; ambil teks di server lalu kirim lewat props.
- **Jangan** memberi `"use client"` pada komponen halaman (`*-page.tsx`). Pisahkan bagian interaktifnya ke komponen sendiri (contoh: `career-page.tsx` server → `career-roles-section.tsx` client).
- Kalau state client harus membungkus markup server (mis. kolom pencarian di hero dan grid hasil di bawahnya berbagi `query`), kirim markup server sebagai **slot** `ReactNode`:

```tsx
// insight-listing-page.tsx (server)
<InsightBrowser intro={<h1>…</h1>} featured={<InsightFeaturedSection locale={locale} />} … />

// insight-browser.tsx ('use client') — hanya memegang state query & page
{intro}<form>…</form>{featured}<InsightExplorer query={query} … />
```

---

## 7. Routing & halaman

- `page.tsx` tipis: ambil params → ambil data → render komponen dari `features/`. Markup besar tidak ditulis di `page.tsx`.
- `<main>` sudah ada di `app/[locale]/layout.tsx`. Komponen halaman di `features/` membungkus section-nya dengan fragment `<>…</>`, **bukan** `<main>` lagi.
- **Setiap `layout.tsx` dan `page.tsx` di bawah `[locale]` wajib memanggil `setRequestLocale(locale)`** sebelum memakai next-intl. Tanpa ini halaman jatuh ke render dinamis (bukan SSG). Cek output `npm run build`: semua route harus `●`.
  - Pengecualian: page yang **hanya** memanggil `redirect()` atau `notFound()` dan tidak merender apa pun (`product/page.tsx`, `[...rest]/page.tsx`) tidak perlu `setRequestLocale` maupun `buildMetadata`. `[...rest]` juga satu-satunya route yang boleh tampil `ƒ` (dinamis) di output build, karena ia menangkap URL apa pun yang tidak dikenal.
- Route dinamis wajib punya `generateStaticParams` dan `notFound()` untuk slug tidak dikenal.
- Link internal memakai `Link` dari `@/i18n/navigation` (otomatis menambahkan prefix locale). **Jangan** pakai `<a href="/...">` atau `next/link` untuk halaman internal.
- Redirect di server memakai `redirect` dari `@/i18n/navigation`: `redirect({href: '/product/bino-premium', locale})`.
- **Loader transisi halaman** (`components/layout/page-transition-loader.tsx`) sudah dipasang di layout dan berlaku di semua halaman: muncul saat reload dan setiap pindah halaman, bertahan sampai halaman baru siap, dan **minimal satu putaran** (`SPIN_DURATION_MS`, 1,8 detik).
  - Klik `Link` terdeteksi otomatis; tidak perlu kode tambahan di halaman baru.
  - Navigasi lewat kode (`router.push`/`router.replace`) wajib memanggil `startPageTransition()` dulu (contoh: `language-switcher.tsx`).
  - Ubah durasi hanya lewat `SPIN_DURATION_MS`; animasi CSS (`animate-loader-spin`, `animate-loader-pulse`) membaca nilai yang sama lewat `--loader-turn`.
- URL yang tidak dikenal ditangkap oleh `app/[locale]/[...rest]/page.tsx` → `notFound()` → `app/[locale]/not-found.tsx` (teks dari namespace `notFound`).

### Template halaman

```tsx
export async function generateMetadata({params}: PageProps<'/[locale]/product/[slug]'>): Promise<Metadata> {
  const {locale, slug} = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    locale,
    path: `/product/${slug}`,
    title: `${product.name} | Binokular`,
    description: getProductContent(product, locale).description,
  });
}

export default async function Page({params}: PageProps<'/[locale]/product/[slug]'>) {
  const {locale, slug} = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductPage product={product} locale={locale} />;
}
```

---

## 8. SEO

- Metadata **selalu** lewat `buildMetadata()` dari `@/lib/seo`. Fungsi ini mengisi title, description, `canonical`, `hreflang` (en, id, x-default), dan Open Graph sekaligus. Jangan menulis objek `alternates`/`openGraph` manual.
- `path` yang dikirim ke `buildMetadata` **tanpa** prefix locale (`/product/socindex`, bukan `/en/product/socindex`).
- URL absolut diambil dari `siteConfig.url` (`config/site.ts`), yang membaca env `NEXT_PUBLIC_SITE_URL`. **Wajib diisi di environment production** (mis. `https://domain-anda.com`), kalau tidak canonical/sitemap akan menunjuk ke `localhost`.
- `app/sitemap.ts` membuat daftar semua route × locale. **Menambah halaman baru = tambahkan path-nya di `getRoutes()`** (route dinamis otomatis ikut dari `productSlugs`, `solutionSlugs`, dst.).
- `app/robots.ts` menunjuk ke sitemap; tidak perlu diubah kecuali ada halaman yang harus diblokir.
- Data terstruktur (JSON-LD) ditulis di `page.tsx` yang bersangkutan (contoh: FAQ di halaman Home).

---

## 9. Tombol (shadcn `Button`)

Semua elemen yang **tampil sebagai tombol** — termasuk link — memakai `Button` dari `@/components/ui/button`. Untuk link, pakai `asChild`:

```tsx
<Button asChild variant="outline-primary" size="md">
  <Link href="/trial-submission">
    {label} <ArrowRight className="size-4" aria-hidden="true" />
  </Link>
</Button>
```

| Variant | Dipakai untuk |
|---|---|
| `default` | Tombol merah utama |
| `white` | Tombol putih teks merah di atas latar merah |
| `light` | Tombol putih teks gelap (FAQ) |
| `outline-primary` | Outline merah di latar terang |
| `outline-light` | Outline putih di latar gelap/merah |
| `ghost`, `link`, `secondary`, `outline`, `destructive` | Bawaan shadcn |

| Size | Tinggi |
|---|---|
| `sm` | 32px |
| `default` | 40px |
| `md` | 44px (radius bawaan) |
| `lg` | 44px (radius 10px) |
| `xl` | 48px |
| `icon` | 36×36 |

- **Dilarang** menulis ulang gaya tombol (`inline-flex h-11 rounded-full bg-primary ...`) langsung di `<Link>`/`<a>`.
- `className` di `Button` hanya untuk penyesuaian kecil (margin, font-weight, radius khusus). Kalau penyesuaian yang sama muncul di 3 tempat atau lebih, jadikan variant/size baru di `button.tsx`.
- Ikon di dalam tombol tidak perlu `ml-2`; jarak sudah diatur oleh `gap` milik `Button`.

---

## 10. Import

- Lintas folder: alias `@/` (`@/components/layout/container`, `@/data/products`).
- Di dalam folder yang sama: relatif `./` (`./product-hero`).
- Jangan import dari `@/app/...` di luar folder `app`.
- Arah dependensi: `app → features → components → (data, types, lib)`. Jangan dibalik.

---

## 11. Aset (`public/`)

- Nama file: huruf kecil, kebab-case, tanpa spasi. `background-hero-solution.svg`, bukan `Backgorund Hero Solution.svg`.
- Folder per area: `images/home/`, `images/products/`, `images/logos/`, `images/elements/`.
- Path gambar ditulis di `data/`, bukan di komponen, kecuali gambar dekoratif yang melekat pada layout.

---

## 12. Warna & styling

Token warna ada di `app/globals.css` (`:root` + `@theme inline`) dan dipakai sebagai class Tailwind biasa.

| Kebutuhan | Class | Nilai |
|---|---|---|
| Judul besar (hero, h1) | `text-heading` | `#211314` |
| Teks tebal/gelap (nama, angka di kartu) | `text-content-strong` | `#262326` |
| Teks paragraf | `text-content` | `#686568` |
| Teks sekunder (meta, label) | `text-content-muted` | `#777777` |
| Teks tersier (tanggal, caption) | `text-content-subtle` | `#888888` |
| Placeholder, ikon pudar | `text-content-faint` | `#999999` |
| Latar gelap (CTA, kartu gelap) | `bg-palette-grey-normal` | `#161518` |
| Garis/border kartu | `border-palette-grey-light` | `#e8e8e8` |
| Border input | `border-line-strong` | `#dedde0` |
| Latar section abu-abu | `bg-surface-muted` | `#f6f6f7` |
| Latar hero kemerahan | `bg-surface-blush` | `#fffafa` |
| Chip ikon merah muda | `bg-palette-red-light` | `#f7e9ea` |
| Aksen pink di latar gelap | `text-brand-blush` | `#e8b6bb` |
| Merah utama | `text-primary`, `bg-primary` | `#b3222a` |

- **Dilarang** menulis `text-[#777]`, `bg-[#171517]`, dsb. untuk warna yang sudah ada di tabel. Warna yang selisihnya kecil (mis. `#e7e7e8` vs `#e8e8e8`) dianggap sama: pakai tokennya.
- Hex mentah (`[#...]`) hanya boleh untuk warna **dekoratif sekali pakai**: gradasi hero, warna chart, warna status (hijau "now hiring").
- Kalau sebuah warna baru muncul di 3 tempat atau lebih, jadikan token: tambah variabel di `:root`, petakan di `@theme inline` sebagai `--color-<nama>`, lalu tambahkan barisnya ke tabel ini.
- Jangan membuat token bernama `neutral-*`, `gray-*`, dsb.: nama itu sudah dipakai palet bawaan Tailwind.

---

## 13. Checklist sebelum commit

```bash
npm run typecheck
npm run lint
npm run build
```

- [ ] Tidak ada teks konten baru di dalam komponen (cek `isIndonesian ?`, `locale === 'id' ?`, string panjang)
- [ ] Key terjemahan baru ada di `en.json` **dan** `id.json`
- [ ] Satu file satu komponen; komponen halaman tidak memakai `"use client"` dan tidak membungkus dengan `<main>`
- [ ] Tidak ada `[#hex]` untuk warna yang sudah punya token (lihat bagian 12)
- [ ] Nama file kebab-case, nama aset tanpa spasi
- [ ] Page/layout baru memanggil `setRequestLocale` dan `buildMetadata`; route baru ditambahkan ke `app/sitemap.ts`
- [ ] Link internal memakai `Link` dari `@/i18n/navigation`; tombol memakai `Button`
- [ ] Output `npm run build` menunjukkan semua route `●` (SSG)
