import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/container";
import type { ProductContent } from "@/types/product";

type ProductProcessSectionProps = {
  process: ProductContent["process"];
};

export async function ProductProcessSection({ process }: ProductProcessSectionProps) {
  const t = await getTranslations("product");

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="rounded-full border border-line-strong px-3 py-1.5 text-[10px] font-medium uppercase text-primary">
            {t("eyebrow.process")}
          </span>
          <h2 className="mt-5 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            {process.title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#6c6c6c] sm:text-base">{process.description}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {process.steps.map((step, stepIndex) => {
            const number = String(stepIndex + 1).padStart(2, "0");
            return (
              <article key={number} className="rounded-[28px] bg-surface-muted p-6 sm:p-7">
                <span className="mb-6 flex items-center gap-4">
                  <p className="grid size-12 place-items-center rounded-full bg-primary text-sm font-semibold text-white">
                    {number}
                  </p>
                  <i className="h-px w-20 bg-primary/55" />
                </span>
                <div className="mb-7 flex min-h-[140px] items-center rounded-[22px] bg-white px-5 py-6 shadow-[0_16px_36px_-28px_rgba(22,21,24,.45)]">
                  <div className="flex w-full flex-wrap items-center gap-2.5">
                    {step.tags.map((tag, index) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3.5 py-1.5 text-xs ${index === 0 ? "bg-palette-red-light text-primary" : "bg-surface-muted text-content"}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <h3 className="font-heading text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-base leading-6 text-content-muted">{step.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
