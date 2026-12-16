import {Bell, ChartNoAxesColumn, Clock3, FileText, TrendingUp, Users, type LucideIcon} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import type { ProductContent } from "@/types/product";

const productFeatureIcons: Record<ProductContent["features"]["cards"][number]["icon"], LucideIcon> = {
  trend: TrendingUp,
  chart: ChartNoAxesColumn,
  live: Clock3,
  users: Users,
  bell: Bell,
  file: FileText,
};

type ProductFeaturesSectionProps = {
  features: ProductContent["features"];
};

const sentimentBars = [
  { key: "positive", barClassName: "w-[86%] bg-brand-blush" },
  { key: "neutral", barClassName: "w-[61%] bg-white/45" },
  { key: "negative", barClassName: "w-[39%] bg-primary" },
] as const;

export async function ProductFeaturesSection({ features }: ProductFeaturesSectionProps) {
  const t = await getTranslations("product");

  return (
    <section className="bg-surface-muted py-12 sm:py-14 lg:py-16">
      <Container>
        <div className="mb-7 grid gap-5 md:grid-cols-2 md:items-end">
          <div>
            <span className="rounded-full border border-line-strong px-3 py-1.5 text-[10px] font-medium uppercase text-primary">
              {t("eyebrow.features")}
            </span>
            <h2 className="mt-5 max-w-lg font-heading text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
              {features.title}
            </h2>
          </div>
          <p className="max-w-lg text-lg leading-7 text-content md:justify-self-end">
            {features.description}
          </p>
        </div>
        <div className="grid auto-rows-fr gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.cards.map((feature, index) => {
            const Icon = productFeatureIcons[feature.icon];
            const isLead = index === 0;
            const isRed = feature.tone === "red";
            return (
              <article
                key={feature.title}
                className={`min-h-[160px] rounded-[20px] border border-palette-grey-light p-5 sm:p-6 ${isLead ? "md:col-span-2 lg:col-span-2 lg:row-span-2 lg:min-h-[300px] bg-palette-grey-normal text-white" : isRed ? "bg-primary text-white" : "bg-white text-[#1c1a1d]"}`}
              >
                <span
                  className={`grid size-9 place-items-center rounded-xl ${isLead ? "bg-primary" : isRed ? "bg-white/15" : "bg-palette-red-light text-primary"}`}
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <h3 className="mt-3 font-heading text-lg font-semibold">{feature.title}</h3>
                <p
                  className={`mt-2 max-w-xl text-sm leading-5 ${isLead || isRed ? "text-white/70" : "text-content-muted"}`}
                >
                  {feature.description}
                </p>
                {feature.tags && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {feature.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-palette-red-light px-3 py-1 text-[10px] font-medium text-primary">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                {isLead && (
                  <div className="mt-5 grid max-w-md gap-2.5 text-xs text-white/65">
                    {sentimentBars.map(({ key, barClassName }) => (
                      <div key={key} className="flex items-center gap-4">
                        <b className="w-12 font-medium">{t(`sentiment.${key}`)}</b>
                        <span className="h-1.5 flex-1 rounded-full bg-white/10">
                          <i className={`block h-full rounded-full ${barClassName}`} />
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
