import {ArrowRight, BarChart3, Globe2, Newspaper, type LucideIcon} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import type { SolutionsOverviewContent } from "@/types/solution";

const solutionIcons: Record<string, LucideIcon> = {
  newspaper: Newspaper,
  globe: Globe2,
  chart: BarChart3,
};

/** `/solutions` landing: intro plus one card per solution. */
export function SolutionsOverview({ content }: { content: SolutionsOverviewContent }) {
  return (
    <div className="pb-16 pt-12 sm:pb-24 sm:pt-24">
      <Container>
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{content.eyebrow}</p>
          <h1 className="text-[30px] font-semibold tracking-tight text-brand-ink sm:text-5xl">{content.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 sm:text-lg sm:leading-7 text-muted-foreground">{content.description}</p>
        </header>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {content.cards.map(({ title, description, href, icon }) => {
            const Icon = solutionIcons[icon];
            return (
              <Link key={href} href={href} className="group rounded-3xl border border-border bg-white p-5 shadow-sm sm:p-7 transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                <span className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-white"><Icon className="size-6" aria-hidden="true" /></span>
                <h2 className="text-xl font-semibold text-brand-ink">{title}</h2>
                <p className="mt-3 md:min-h-[5.5rem] text-sm leading-6 text-muted-foreground">{description}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{content.linkLabel} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
