import {FileText, Filter, Search, Users, type LucideIcon} from "lucide-react";
import { Container } from "@/components/layout/container";
import type { SolutionContent } from "@/types/solution";
import { SolutionCircleRings } from "./solution-circle-rings";
import { SolutionEyebrow } from "./solution-eyebrow";
import { SolutionSectionHeading } from "./solution-section-heading";

const solutionIcons: Record<string, LucideIcon> = {
  file: FileText,
  filter: Filter,
  search: Search,
  users: Users,
};

export function SolutionProcessSection({ content, newsMonitoringLayout = false }: { content: SolutionContent; newsMonitoringLayout?: boolean }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SolutionSectionHeading
          eyebrow={content.title}
          title={content.sectionTitle}
          description={content.sectionDescription ?? content.description}
        />
        <div className="relative mt-10 overflow-hidden rounded-4xl bg-linear-to-br from-[#a71920] via-[#9f1d22] to-[#a43a3e] p-7 text-white shadow-xl sm:p-10 lg:p-16">
          <SolutionCircleRings className="-right-36 -top-36" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <SolutionEyebrow dark>{content.details.sections.howItWorks}</SolutionEyebrow>
              <h3 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
                {content.cardTitle}
              </h3>
            </div>
            <p className="max-w-xl text-lg leading-7 text-white/75">
              {content.cardDescription}
            </p>
          </div>
          <div className="relative mt-8 grid gap-3 md:grid-cols-3">
            {content.details.steps.map(({ title, description, icon }, index) => {
              const Icon = solutionIcons[icon];
              return (
                <article
                  key={title}
                  className="rounded-2xl border border-white/15 bg-white/8 p-5"
                >
                  {newsMonitoringLayout ? (
                    <div className="flex items-start gap-4">
                      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-white/65">
                          {content.details.sections.step} 0{index + 1}
                        </p>
                        <h4 className="mt-1 text-lg font-semibold">{title}</h4>
                        <p className="mt-2 text-sm leading-5 text-white/75">{description}</p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-white/55">
                        {content.details.sections.step} 0{index + 1}
                      </p>
                      <h4 className="mt-1 text-lg font-semibold">{title}</h4>
                      <p className="mt-2 text-sm leading-5 text-white/70">{description}</p>
                    </>
                  )}
                </article>
              );
            })}
          </div>
          <div className="relative mt-8 grid gap-5 border-t border-white/20 pt-7 sm:grid-cols-3">
            {content.details.metrics.map((metric) => (
              <div key={metric.value} className={`flex items-baseline gap-3 ${newsMonitoringLayout ? "justify-center" : ""}`}>
                <strong className="text-2xl font-semibold sm:text-3xl">
                  {metric.value}
                </strong>
                <span className="text-sm text-white/65">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
