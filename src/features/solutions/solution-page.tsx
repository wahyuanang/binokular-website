import { getSolutionContent } from "@/data/solutions";
import type { Solution } from "@/types/solution";
import { SolutionAudienceSection } from "./solution-audience-section";
import { SolutionContactSection } from "./solution-contact-section";
import { SolutionHero } from "./solution-hero";
import { SolutionProcessSection } from "./solution-process-section";
import { SolutionProductsSection } from "./solution-products-section";
import { SolutionWhySection } from "./solution-why-section";

type SolutionPageProps = {
  solution: Solution;
  locale: string;
};

/** Template shared by every solution page. All text comes from `data/solutions/<slug>.ts`. */
export function SolutionPage({ solution, locale }: SolutionPageProps) {
  const content = getSolutionContent(solution, locale);
  const newsMonitoringLayout = solution.slug === "news-monitoring";
  const processLayout = newsMonitoringLayout || solution.slug === "social-media-monitoring";

  return (
    <div className="overflow-hidden pb-20">
      <SolutionHero content={content} />
      <SolutionProcessSection content={content} newsMonitoringLayout={processLayout} />
      <SolutionWhySection content={content} newsMonitoringLayout={newsMonitoringLayout} />
      <SolutionAudienceSection content={content} />
      <SolutionProductsSection content={content} />
      <SolutionContactSection solution={solution} content={content} />
    </div>
  );
}
