import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import type { ProductContent } from "@/types/product";

type ProductCtaSectionProps = {
  cta: ProductContent["cta"];
};

export function ProductCtaSection({ cta }: ProductCtaSectionProps) {
  return (
    <section className="pb-16 pt-4 sm:pb-20">
      <Container>
        <div
          className="grid gap-8 rounded-3xl bg-palette-grey-normal px-6 py-12 text-center text-white sm:px-10 sm:py-16"
          style={{ backgroundImage: "radial-gradient(ellipse at left,rgba(150,25,34,.48),transparent 48%)" }}
        >
          <div>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">{cta.title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-7 text-white/65">{cta.description}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="md" className="rounded-lg font-semibold">
              <Link href="/trial-submission">
                {cta.primary} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="md" className="rounded-lg">
              <Link href="/trial-submission">{cta.secondary}</Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
