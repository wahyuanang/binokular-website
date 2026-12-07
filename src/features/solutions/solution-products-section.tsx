import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { SolutionContent } from "@/types/solution";
import { SolutionSectionHeading } from "./solution-section-heading";

export function SolutionProductsSection({ content }: { content: SolutionContent }) {
  return (
    <section className="py-16 sm:py-20">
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
              className="rounded-4xl border border-border bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div>
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {product.label}
                  </span>
                  <h3 className="mt-4 text-3xl font-semibold text-brand-ink">
                    {product.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                    {product.description}
                  </p>
                  <div className="mt-5 flex items-start gap-3 rounded-2xl bg-primary p-4 text-white">
                    <Check
                      className="mt-0.5 size-5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="font-semibold">
                        {content.details.sections.confidentDecisions}
                      </h4>
                      <p className="mt-1 text-sm leading-5 text-white/80">
                        {content.details.sections.confidentDescription}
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
                  {content.details.productFacts.map(({ label, value }) => (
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
              <div className="relative mt-8 overflow-hidden rounded-3xl bg-linear-to-br from-[#a71920] to-[#a43a3e] p-4 sm:p-7">
                <div className="absolute inset-0 opacity-20 [background:radial-gradient(#ffffff_1px,transparent_1px)] background-size-[22px_22px]" />
                <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-2xl">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    width={1600}
                    height={900}
                    sizes="(max-width: 768px) 100vw, 1200px"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
