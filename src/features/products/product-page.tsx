import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { getProductContent } from "@/data/products";
import type { Product } from "@/types/product";
import { ProductAudienceSection } from "./product-audience-section";
import { ProductCoverageMarquee } from "./product-coverage-marquee";
import { ProductCtaSection } from "./product-cta-section";
import { ProductDifferenceSection } from "./product-difference-section";
import { ProductFamilySection } from "./product-family-section";
import { ProductFeaturesSection } from "./product-features-section";
import { ProductHero } from "./product-hero";
import { ProductProcessSection } from "./product-process-section";

type ProductPageProps = {
  product: Product;
  locale: string;
};

/** Template shared by every product page. All text comes from `data/products/<slug>.ts`. */
export function ProductPage({ product, locale }: ProductPageProps) {
  const content = getProductContent(product, locale);

  return (
    <>
      <ProductHero product={product} content={content} />
      <ProductCoverageMarquee items={content.coverage} label={content.tickerLabel} />
      <ProductDifferenceSection difference={content.difference} />
      <ProductFeaturesSection features={content.features} />
      <ProductProcessSection process={content.process} />
      <ProductAudienceSection product={product} audience={content.audience} />
      <TestimonialsSection />
      <ProductFamilySection product={product} family={content.family} locale={locale} />
      <ProductCtaSection cta={content.cta} />
    </>
  );
}
