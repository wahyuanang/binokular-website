import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import type { ProductContent } from "@/types/product";

type ProductProcessSectionProps = {
  process: ProductContent["process"];
};

export async function ProductProcessSection({ process }: ProductProcessSectionProps) {
  const t = await getTranslations("product");

  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="rounded-full border border-line-strong px-3 py-1.5 text-[10px] font-medium uppercase text-primary">
            {t("eyebrow.process")}
          </span>
          <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {process.title}
          </h2>
          <p className="mt-3 text-lg leading-7 text-[#6c6c6c]">{process.description}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {process.steps.map((step, stepIndex) => {
            const number = String(stepIndex + 1).padStart(2, "0");
            return (
              <article key={number} className="rounded-[24px] bg-surface-muted p-5 sm:p-6">
                <span className="mb-5 flex items-center gap-3.5">
                  <p className="grid size-10 place-items-center rounded-full bg-primary text-xs font-semibold text-white">
                    {number}
                  </p>
                  <i className="h-px w-14 bg-primary/55" />
                </span>
                <div className="mb-5 flex min-h-[112px] items-center rounded-[18px] bg-white px-4 py-5 shadow-[0_16px_36px_-28px_rgba(22,21,24,.45)]">
                  <div className="flex w-full flex-wrap items-center gap-2">
                    {step.tags.map((tag, index) => (
                      <span
                        key={tag}
                        className={`rounded-full px-2.5 py-1 text-[11px] leading-4 ${index === 0 ? "bg-palette-red-light text-primary" : "bg-surface-muted text-content"}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-5 text-content-muted">{step.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
