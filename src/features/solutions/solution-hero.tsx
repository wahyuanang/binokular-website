import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FloatingHeroElement } from "@/components/animations/floating-hero-element";
import { solutionHeroElements } from "@/data/solutions";
import type { SolutionContent } from "@/types/solution";

const heroElementPositions = {
  "top-left": "left-[8%] top-[12%]",
  "top-right": "right-[8%] top-[12%]",
  "bottom-left": "bottom-[12%] left-[8%]",
  "bottom-right": "bottom-[12%] right-[8%]",
} as const;

export function SolutionHero({ content }: { content: SolutionContent }) {
  return (
    <section className="relative isolate flex min-h-[420px] items-center py-14 sm:min-h-[650px] sm:py-20">
      <Image
        src="/images/elements/background-hero-solution.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
      />
      {solutionHeroElements.map(({ src, position }, index) => (
        <FloatingHeroElement
          key={src}
          src={src}
          delay={index * 0.18}
          positionClassName={heroElementPositions[position]}
        />
      ))}
      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-[30px] font-semibold leading-tight tracking-tight text-[#982d23] sm:text-5xl lg:text-5xl">
            {content.heroTitle}
          </h1>
          {content.description && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-6 sm:mt-6 sm:text-lg sm:leading-7 text-muted-foreground">
              {content.description}
            </p>
          )}
          <Button asChild size="xl" className="mt-8 font-semibold">
            <Link href="/trial-submission">
              {content.details.sections.trial}{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
