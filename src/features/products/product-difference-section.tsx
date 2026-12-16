import {Clock3, Infinity, LayoutGrid, type LucideIcon} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import type { ProductContent } from "@/types/product";

const productMetricIcons: Record<ProductContent["difference"]["metrics"][number]["icon"], LucideIcon> = {
  infinity: Infinity,
  grid: LayoutGrid,
  clock: Clock3,
};

type ProductDifferenceSectionProps = {
  difference: ProductContent["difference"];
};

export async function ProductDifferenceSection({ difference }: ProductDifferenceSectionProps) {
  const t = await getTranslations("product");
  const lastLine = difference.headline.length - 1;

  return (
    <section className="relative isolate overflow-hidden bg-palette-grey-normal py-16 text-white sm:py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(ellipse_at_bottom,rgba(135,27,34,.55),transparent_72%)]" />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wide text-brand-blush">
            {t("eyebrow.difference")}
          </span>
          <h2 className="mt-6 font-heading text-3xl font-bold leading-tight sm:text-4xl">
            {difference.headline.map((line, index) => (
              <span key={index}>
                {line.text}
                {line.accent && (
                  <>
                    {" "}
                    <span className="text-brand-blush">{line.accent}</span>
                  </>
                )}
                {index < lastLine && <br />}
              </span>
            ))}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-7 text-white/60">
            {difference.description}
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {difference.metrics.map(({ value, label, detail, icon }, index) => {
            const Icon = productMetricIcons[icon];
            return (
              <article
                key={value}
                className={`rounded-[22px] border border-white/10 p-6 sm:p-7 ${index === 0 ? "bg-primary" : "bg-white/5.5"}`}
              >
                <div className="flex items-center gap-3 sm:block">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/15">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <p className="min-w-0 font-heading text-3xl font-bold sm:mt-5 sm:text-5xl">{value}</p>
                </div>
                <span className="mt-3 block h-0.5 w-7 bg-primary" />
                <h3 className="mt-4 text-lg font-semibold">{label}</h3>
                <p className="mt-2 text-sm leading-5 text-white/65">{detail}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
