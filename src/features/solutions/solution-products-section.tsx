import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { SolutionContent } from "@/types/solution";
import { SolutionSectionHeading } from "./solution-section-heading";

export function SolutionProductsSection({ content }: { content: SolutionContent }) {
  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SolutionSectionHeading
          eyebrow={content.details.sections.ourProducts}
          title={content.details.sections.productSectionTitle}
          description={content.details.sections.productSectionDescription}
        />
        <div className="mt-10 grid gap-6">
          {content.products.map((product) => (
            <article
              key={product.title}
              className="rounded-2xl sm:rounded-4xl border border-border bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div>
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {product.label}
                  </span>
                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-brand-ink">
                    {product.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl bg-primary p-4 text-white">
                    <Sparkles
                      className="mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base leading-6 sm:text-xl sm:leading-7 font-semibold">{product.highlightTitle ?? content.details.sections.confidentDecisions}</h4>
                      <p className="mt-1 text-sm leading-5 text-white/80">
                        {product.highlightDescription ?? content.details.sections.confidentDescription}
                      </p>
                    </div>
                  </div>
                  <Button asChild size="md" className="mt-5 h-auto whitespace-normal py-3 font-semibold">
                    <Link href={product.href}>
                      {content.details.sections.learnMore} {product.title}{" "}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
                <dl className="divide-y divide-border rounded-2xl border border-primary/70 bg-surface-muted px-5">
                  {(product.facts ?? content.details.productFacts).map(({ label, value }) => (
                    <div key={label} className="py-4">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm leading-5 text-brand-ink">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              {/* Mirrors the Figma "Product Visual" frame (1182 wide): red gradient with
                  deco rings, and the product panel inset 48px / 32px, flush to the bottom. */}
              <div className="@container relative mt-8 overflow-hidden rounded-3xl bg-[linear-gradient(90deg,#991b1b_51%,#9f3434_100%)] px-[4.06%] pt-[2.71%]">
                <span aria-hidden="true" className="pointer-events-none absolute left-[90.52cqw] top-[-6.77cqw] size-[18.61cqw] rounded-full border-[1.5px] border-white/12" />
                <span aria-hidden="true" className="pointer-events-none absolute left-[84.6cqw] top-[-12.69cqw] size-[30.46cqw] rounded-full border-[1.5px] border-white/12" />
                <span aria-hidden="true" className="pointer-events-none absolute left-[78.68cqw] top-[-18.61cqw] size-[42.3cqw] rounded-full border-[1.5px] border-white/12" />
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  width={2172}
                  height={930}
                  quality={90}
                  sizes="(min-width: 1512px) 1086px, 92vw"
                  className="relative block h-auto w-full"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
