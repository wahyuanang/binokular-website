import { Activity, Clock3 } from "lucide-react";
import { Container } from "@/components/layout/container";
import type { AboutContent } from "@/data/about";

export function AboutHero({ content }: { content: AboutContent }) {
  return (
    <section className="relative isolate overflow-hidden bg-palette-grey-normal pb-16 pt-16 text-white sm:pb-20 sm:pt-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(151,26,35,.42),transparent_70%)]" />
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium uppercase tracking-wide text-brand-blush">
            {content.heroEyebrow}
          </span>
          <h1 className="mx-auto mt-7 max-w-4xl font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {content.heroTitle}
            <br />
            <span className="text-brand-blush">{content.heroAccent}</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-7 text-white/65">
            {content.heroDescription}
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2 sm:mt-16">
          {content.metrics.map((metric, index) => (
            <article
              key={metric.value}
              className={`rounded-3xl border p-7 sm:p-9 ${index === 0 ? "border-primary bg-linear-to-br from-[#bd242e] to-[#851c24]" : "border-white/10 bg-white/6"}`}
            >
              <span
                className={`grid size-11 place-items-center rounded-xl ${index === 0 ? "bg-white/15" : "bg-primary"}`}
              >
                {index === 0 ? (
                  <Activity className="size-5" aria-hidden="true" />
                ) : (
                  <Clock3 className="size-5" aria-hidden="true" />
                )}
              </span>
              <p className="mt-5 font-heading text-5xl font-semibold tracking-tight sm:text-6xl">
                {metric.value}
              </p>
              <span className="mt-4 block h-[3px] w-9 rounded-full bg-[#e14a53]" />
              <h2 className="mt-4 font-heading text-lg font-semibold sm:text-xl">
                {metric.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-white/65">
                {metric.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
