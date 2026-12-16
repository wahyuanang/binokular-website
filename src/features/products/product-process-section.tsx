import { getTranslations } from "next-intl/server";
import { ArrowRight, Sparkles } from "lucide-react";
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
              <div key={number}>
                <div className="mb-4 ml-2 flex items-center gap-3.5">
                  <span className="grid size-10 place-items-center rounded-full bg-primary text-xs font-semibold text-white">
                    {number}
                  </span>
                  <i className="h-[2px] w-14 rounded-full bg-gradient-to-r from-primary to-[#e8b6bb]" />
                </div>
                <article className="rounded-[24px] bg-surface-muted p-5 sm:p-6">
                <div className="mb-4 flex min-h-[112px] items-center rounded-[18px] bg-white px-3.5 py-3 shadow-[0_16px_36px_-28px_rgba(22,21,24,.45)]">
                  {step.visual === "tracking-list" ? (
                    <div className="w-full">
                      <p className="mb-2 text-[10px] font-medium text-content-muted">{step.visualLabel ?? t("process.trackingList")}</p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {step.tags.map((tag, index) => (
                          <span key={tag} className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] leading-3.5 ${index === 0 ? "bg-palette-red-light text-primary" : "bg-surface-muted text-content"}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : step.visual === "ai-processing" && step.visualLabel ? (
                    <div aria-hidden="true" className="flex w-full items-center justify-between gap-2">
                      <div className="min-w-0 flex-1 rounded-xl bg-surface-muted p-3">
                        <p className="mb-2 text-[9px] font-semibold uppercase tracking-wide text-content-muted">{t("process.articles")}</p>
                        <div className="space-y-1.5">
                          <span className="block h-1.5 w-full rounded-full bg-[#d9d9d9]" />
                          <span className="block h-1.5 w-4/5 rounded-full bg-[#e3e3e3]" />
                          <span className="block h-1.5 w-3/5 rounded-full bg-[#e3e3e3]" />
                        </div>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-primary/60" />
                      <div className="flex shrink-0 flex-col items-center gap-1 rounded-xl bg-palette-red-light px-3 py-2 text-primary">
                        <Sparkles className="size-5" />
                        <span className="text-[9px] font-bold uppercase tracking-wide">{step.visualLabel}</span>
                      </div>
                      <ArrowRight className="size-4 shrink-0 text-primary/60" />
                      <div className="flex shrink-0 flex-col gap-1">
                        {step.tags.map((tag, index) => (
                          <span key={tag} className={`rounded-full px-2 py-1 text-[9px] leading-3 ${index === 0 ? "bg-palette-red-light text-primary" : index === 2 ? "bg-primary text-white" : "bg-surface-muted text-content"}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : step.visual === "ai-processing" || step.visual === "research-analysis" ? (
                    <div aria-hidden="true" className="flex w-full items-center gap-2">
                      <div className="min-w-0 flex-1 space-y-2">
                        {step.tags.map((tag, index) => (
                          <div key={tag} className="flex items-center gap-2">
                            <span className="size-4 shrink-0 rounded-full bg-[#e8e8e8]" />
                            <span className={`h-1.5 rounded-full ${index === 0 ? "w-3/4" : index === 1 ? "w-1/2" : "w-5/6"} bg-[#e8e8e8]`} />
                          </div>
                        ))}
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        {step.tags.map((tag, index) => (
                          <span key={tag} className={`rounded-full px-2.5 py-1 text-[10px] leading-3 ${index === 0 ? "bg-palette-red-light text-primary" : index === 2 ? "bg-primary text-white" : "bg-surface-muted text-content"}`}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : step.visual === "verified-report" || step.visual === "export-report" ? (
                    <div aria-hidden="true" className="flex w-full items-center justify-center gap-4">
                      <div className="w-[38%] rounded-xl bg-palette-red-light px-3 py-2.5">
                        <span className="mb-1.5 block h-1.5 w-2/3 rounded-full bg-primary" />
                        <span className="mb-1.5 block h-1.5 w-full rounded-full bg-primary/25" />
                        <span className="mb-1.5 block h-1.5 w-4/5 rounded-full bg-primary/25" />
                        <span className="block h-1.5 w-5/6 rounded-full bg-primary/25" />
                      </div>
                      <span className="w-8 border-t-2 border-dashed border-primary/35" />
                      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-palette-red-light p-1.5">
                        <span className="grid size-full place-items-center rounded-full bg-primary text-3xl font-light text-white">✓</span>
                      </span>
                    </div>
                  ) : (
                    <div className="flex w-full flex-wrap items-center gap-1.5">
                      {step.tags.map((tag, index) => (
                        <span key={tag} className={`rounded-full px-2.5 py-1 text-[11px] leading-4 ${index === 0 ? "bg-palette-red-light text-primary" : "bg-surface-muted text-content"}`}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-5 text-content-muted">{step.description}</p>
                </article>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
