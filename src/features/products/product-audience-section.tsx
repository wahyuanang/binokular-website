import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import { ActionUseCases } from "@/components/sections/action-use-cases";
import type { Product, ProductContent } from "@/types/product";

type ProductAudienceSectionProps = {
  product: Product;
  audience: ProductContent["audience"];
};

export async function ProductAudienceSection({ product, audience }: ProductAudienceSectionProps) {
  const t = await getTranslations("product");
  const items = audience.cases.map((item, index) => ({
    ...item,
    number: String(index + 1).padStart(2, "0"),
    image: item.image ?? product.visual,
    imageAlt: audience.imageAlt,
  }));

  return (
    <section className="bg-surface-muted py-16 sm:py-20 lg:py-24">
      <Container>
        <ActionUseCases
          eyebrow={t("eyebrow.audience")}
          title={audience.title}
          description={audience.description}
          items={items}
        />
      </Container>
    </section>
  );
}
