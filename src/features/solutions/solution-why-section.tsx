import {AlertTriangle, BarChart3, Bell, Database, FileText, Filter, Globe2, Megaphone, Newspaper, Search, ShieldCheck, TrendingUp, Users, type LucideIcon} from "lucide-react";
import { Container } from "@/components/layout/container";
import type { SolutionContent } from "@/types/solution";
import { SolutionCircleRings } from "./solution-circle-rings";
import { SolutionSectionHeading } from "./solution-section-heading";

const solutionIcons: Record<string, LucideIcon> = {
  newspaper: Newspaper,
  globe: Globe2,
  chart: BarChart3,
  bell: Bell,
  file: FileText,
  search: Search,
  shield: ShieldCheck,
  users: Users,
  filter: Filter,
  megaphone: Megaphone,
  alert: AlertTriangle,
  "trending-up": TrendingUp,
};

export function SolutionWhySection({ content, newsMonitoringLayout = false }: { content: SolutionContent; newsMonitoringLayout?: boolean }) {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SolutionSectionHeading
          eyebrow={content.details.sections.whyBinokular}
          title={content.details.sections.whyTitle}
          description={content.details.sections.whyDescription}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className={`relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#a71920] to-[#a43a3e] p-5 text-white shadow-lg sm:p-9 ${newsMonitoringLayout ? "lg:min-h-[312px]" : ""}`}>
            <SolutionCircleRings className="-right-28 -top-40 opacity-70" />
            <p className="relative z-10 flex items-center gap-3 font-semibold">
              <span className="rounded-xl border border-white/20 bg-white/10 p-3">
                <Database className="size-5" />
              </span>
              {content.details.sections.trackedTitle}
            </p>
            <div className="relative z-10">
              <strong className="block text-4xl sm:text-5xl font-semibold">
                {content.details.sections.trackedValue}
              </strong>
              <p className="mt-3 text-sm text-white/75">
                {content.details.sections.archiveDescription}
              </p>
            </div>
          </article>
          <div className="grid gap-4">
            {content.details.differentiators.map(({ title, description, icon }) => {
              const Icon = solutionIcons[icon];
              return (
                <article
                  key={title}
                  className={`flex items-start gap-3 sm:items-center sm:gap-5 rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-6 ${newsMonitoringLayout ? "min-h-[145px]" : ""}`}
                >
                  <span className="shrink-0 rounded-xl bg-primary p-3.5 text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg leading-6 sm:text-2xl sm:leading-8 font-semibold text-brand-ink">{title}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">
                      {description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
