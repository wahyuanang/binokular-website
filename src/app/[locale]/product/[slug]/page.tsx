import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {setRequestLocale} from 'next-intl/server';
import {ProductPage} from '@/features/products/product-page';
import {getProduct, getProductContent, productSlugs} from '@/data/products';
import {buildMetadata} from '@/lib/seo';

export function generateStaticParams() {
  return productSlugs.map((slug) => ({slug}));
}

export async function generateMetadata({params}: PageProps<'/[locale]/product/[slug]'>): Promise<Metadata> {
  const {slug, locale} = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return buildMetadata({
    locale,
    path: `/product/${slug}`,
    title: `${product.name} | Binokular`,
    description: getProductContent(product, locale).description,
  });
}

export default async function ProductDetailPage({params}: PageProps<'/[locale]/product/[slug]'>) {
  const {slug, locale} = await params;
  setRequestLocale(locale);
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductPage product={product} locale={locale} />;
}
