import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { getProductContent, products } from "@/data/products";
import type { Product, ProductContent } from "@/types/product";

type ProductFamilySectionProps = {
  product: Product;
  family: ProductContent["family"];
  locale: string;
};

/** "Binokular family" cards linking to every product, highlighting the current one. */
export async function ProductFamilySection({ product, family, locale }: ProductFamilySectionProps) {
  const t = await getTranslations("product");

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mb-8 grid gap-5 md:grid-cols-2 md:items-end">
          <div>
            <span className="rounded-full border border-line-strong px-3 py-1.5 text-[10px] font-medium uppercase text-primary">
              {t("eyebrow.family")}
            </span>
            <h2 className="mt-5 font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {family.titleLines.map((line, index) => (
                <span key={line}>
                  {index > 0 && <br />}
                  {line}
                </span>
              ))}
            </h2>
          </div>
          {family.description && (
            <p className="max-w-lg text-lg leading-7 text-content md:justify-self-end">{family.description}</p>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(products).map((related) => {
            const isCurrent = related.slug === product.slug;
            return (
              <Link
                key={related.slug}
                href={`/product/${related.slug}`}
                className={`group overflow-hidden rounded-[20px] border bg-white transition-all hover:-translate-y-1 hover:shadow-lg ${isCurrent ? "border-primary ring-1 ring-primary" : "border-palette-grey-light"}`}
              >
                <div className="relative h-32 overflow-hidden bg-surface-muted p-3">
                  <Image
                    src={related.visual}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[10px] font-semibold text-primary shadow-sm">
                    {isCurrent ? t("family.youAreHere") : t("family.explore")}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-heading text-base font-semibold">{related.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-content-muted">
                    {getProductContent(related, locale).description}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    {isCurrent
                      ? t("family.currentlyViewing")
                      : t("family.exploreProduct", { name: related.name })}{" "}
                    {!isCurrent && <ArrowRight className="size-3.5" />}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
