import type {Locale} from '@/types';
import type {Product, ProductContent, ProductSlug} from '@/types/product';
import {binoPremium} from './bino-premium';
import {jangkara} from './jangkara';
import {newstensity} from './newstensity';
import {socindex} from './socindex';

/** Order here is the order of the "Binokular family" cards. */
export const products: Record<ProductSlug, Product> = {
  'bino-premium': binoPremium,
  newstensity,
  socindex,
  jangkara,
};

export const productSlugs = Object.keys(products) as ProductSlug[];

export function getProduct(slug: string): Product | undefined {
  return products[slug as ProductSlug];
}

/** Content for the requested locale, falling back to English. */
export function getProductContent(product: Product, locale: string): ProductContent {
  return product.content[locale as Locale] ?? product.content.en;
}
