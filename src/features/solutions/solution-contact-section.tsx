import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { Solution, SolutionContent } from "@/types/solution";

/** Laptop + tablet mockups exported from Figma ("Devices / <solution>"), 1410x1140 each. */
const deviceImages: Record<Solution["slug"], string> = {
  "news-monitoring": "/images/solutions/cta-devices-news-monitoring.webp",
  "social-media-monitoring": "/images/solutions/cta-devices-social-media-monitoring.webp",
  "digital-research": "/images/solutions/cta-devices-digital-research.webp",
};

export function SolutionContactSection({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  const deviceImage = deviceImages[solution.slug];
  return (
    <section className="pb-8 pt-8">
      <Container>
        <div className="relative grid overflow-hidden rounded-2xl sm:rounded-4xl bg-linear-to-r from-[#a71920] via-[#a52b30] to-[#d39394] p-5 text-white sm:p-12 lg:grid-cols-[1fr_.8fr] lg:items-center lg:p-14">
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/75">
              {content.details.sections.footerEyebrow}
            </p>
            <h2 className="mt-4 text-2xl font-semibold leading-tight sm:text-4xl">
              {content.bannerTitle}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-6 sm:text-lg sm:leading-7 text-white/80">
              {content.bannerDescription}
            </p>
            <Button asChild variant="outline-light" size="md" className="mt-6 h-auto whitespace-normal border-white/60 py-3 font-semibold">
              <Link href="/trial-submission">
                {content.details.sections.trial}{" "}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
          {deviceImage ? (
            <div className="relative mx-auto mt-8 w-full max-w-[470px] lg:-my-6 lg:mt-0">
              <Image
                src={deviceImage}
                alt={content.products.map((product) => product.title).join(", ")}
                width={1410}
                height={1140}
                quality={100}
                sizes="(min-width: 1024px) 940px, 100vw"
                className="h-auto w-full"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
