import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { Product, ProductContent } from "@/types/product";

type ProductHeroProps = {
  product: Product;
  content: ProductContent;
};

export async function ProductHero({ product, content }: ProductHeroProps) {
  const t = await getTranslations("product");

  return (
    <section className="hero-grid relative isolate overflow-hidden bg-surface-blush pb-10 pt-10 sm:pb-12 sm:pt-14">
      <Image
        src="/images/home/background-hero-binokular.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-top opacity-35"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,255,255,.72)_0%,rgba(255,251,251,.35)_48%,rgba(255,255,255,.78)_100%)]" />
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-[#ded9d9] bg-white/70 px-3 py-1.5 text-xs font-medium text-primary">
            {content.category}
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-heading sm:text-5xl lg:text-[64px]">
            {product.name}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-content sm:text-base sm:leading-7">
            {content.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Button asChild size="md" className="rounded-lg font-semibold">
              <Link href="/trial-submission">
                {content.hero.cta}{" "}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <div className="flex items-center gap-3 text-left text-xs leading-5 text-muted-foreground sm:text-sm">
              <span className="flex -space-x-2">
                <i className="size-7 rounded-full border-2 border-white bg-primary" />
                <i className="size-7 rounded-full border-2 border-white bg-brand-blush" />
                <i className="size-7 rounded-full border-2 border-white bg-[#494949]" />
              </span>
              <span>
                {t("trustedBy.line1")}
                <br />
                {t("trustedBy.line2")}
              </span>
            </div>
          </div>
        </div>

        {/* Mirrors the Figma "Showcase" frame (1264×600): a brand panel inset 40px,
            with the transparent composition (dashboard, cards, chips, bottom fade) on top. */}
        <div className="relative mx-auto mt-12 w-full max-w-[1264px] sm:mt-14">
          <div
            aria-hidden="true"
            className="absolute inset-x-[3.165%] top-[6.667%] bottom-[6.667%] overflow-hidden rounded-t-[clamp(16px,2.2vw,28px)]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px),${product.heroGradient}`,
              backgroundSize: "96px 96px,96px 96px,cover",
            }}
          />
          <Image
            src={product.visual}
            alt={t("heroImageAlt", { name: product.name })}
            width={2528}
            height={1200}
            quality={90}
            priority
            sizes="(min-width: 1512px) 1264px, 100vw"
            className="relative block h-auto w-full"
          />
        </div>
      </Container>
    </section>
  );
}
