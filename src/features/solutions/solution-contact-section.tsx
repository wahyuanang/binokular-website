import {ArrowRight, BarChart3, Globe2, Newspaper, type LucideIcon} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { Solution, SolutionContent } from "@/types/solution";

const solutionIcons: Record<string, LucideIcon> = {
  chart: BarChart3,
  globe: Globe2,
  newspaper: Newspaper,
};

export function SolutionContactSection({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  const HeroIcon = solutionIcons[solution.icon];
  return (
    <section className="pb-8 pt-8">
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-r from-[#a71920] via-[#a52b30] to-[#d39394] p-8 text-white sm:p-12 lg:p-14">
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/75">
              {content.details.sections.footerEyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {content.bannerTitle}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-7 text-white/80">
              {content.bannerDescription}
            </p>
            <Button asChild variant="outline-light" size="md" className="mt-6 h-auto border-white/60 py-3 font-semibold">
              <Link href="/trial-submission">
                {content.details.sections.trial}{" "}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="pointer-events-none absolute -bottom-16 -right-5 hidden size-64 items-center justify-center rounded-full border border-white/20 text-white/15 md:flex">
            <HeroIcon className="size-28" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}
