import {AlertTriangle, BarChart3, GraduationCap, Globe2, Megaphone, TrendingUp, Users, type LucideIcon} from "lucide-react";
import { Container } from "@/components/layout/container";
import type { SolutionContent } from "@/types/solution";
import { SolutionEyebrow } from "./solution-eyebrow";

const solutionIcons: Record<string, LucideIcon> = {
  globe: Globe2,
  chart: BarChart3,
  users: Users,
  megaphone: Megaphone,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
  alert: AlertTriangle,
};

export function SolutionAudienceSection({ content }: { content: SolutionContent }) {
  return (
    <section className="bg-surface-muted py-12 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <SolutionEyebrow>{content.details.sections.whoItsFor}</SolutionEyebrow>
            <h2 className="mt-4 max-w-sm text-2xl sm:text-4xl font-bold leading-tight tracking-tight text-brand-ink">
              {content.details.sections.audienceTitle}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 sm:text-lg sm:leading-7 text-muted-foreground">
              {content.details.sections.audienceDescription}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.details.audiences.map(({ title, description, icon }) => {
              const Icon = solutionIcons[icon];
              return (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm"
                >
                  <span className="h-fit shrink-0 rounded-xl bg-primary p-3 text-white">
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
