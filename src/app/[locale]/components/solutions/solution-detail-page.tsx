import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  Bell,
  Check,
  Database,
  FileText,
  Filter,
  Globe2,
  GraduationCap,
  Megaphone,
  Newspaper,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/layout/container";
import { FloatingHeroElement } from "@/components/animations/floating-hero-element";
import { solutionContent, solutionHeroElements } from "@/data/solutions";
import type { Solution } from "@/data/solutions";
import type { SolutionContent } from "@/types/solution";

const icons: Record<string, LucideIcon> = {
  newspaper: Newspaper,
  globe: Globe2,
  chart: BarChart3,
  bell: Bell,
  file: FileText,
  search: Search,
  shield: ShieldCheck,
  users: Users,
  filter: Filter,
  megaphone: Megaphone,
  alert: AlertTriangle,
  "trending-up": TrendingUp,
  "graduation-cap": GraduationCap,
};

const heroElementPositions = {
  "top-left": "left-[8%] top-[12%]",
  "top-right": "right-[8%] top-[12%]",
  "bottom-left": "bottom-[12%] left-[8%]",
  "bottom-right": "bottom-[12%] right-[8%]",
} as const;

export function getSolutionContent(solution: Solution): SolutionContent {
  return solution.content ?? solutionContent;
}

export function SolutionHero({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  return (
    <section className="relative isolate flex min-h-[570px] items-center py-20 sm:min-h-[650px]">
      <Image
        src="/images/elements/Backgorund Hero Solution.svg"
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
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#982d23] sm:text-5xl lg:text-6xl">
            {solution.heroTitle}
          </h1>
          {solution.description && (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {solution.description}
            </p>
          )}
          <Link
            href="/trial-submission"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-[10px] bg-primary px-6 text-sm font-semibold text-white transition hover:bg-primary-hover"
          >
            {content.sections.trial}{" "}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export function SolutionProcess({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={solution.title}
          title={solution.sectionTitle}
          description={solution.sectionDescription ?? solution.description}
        />
        <div className="relative mt-10 overflow-hidden rounded-4xl bg-linear-to-br from-[#a71920] via-[#9f1d22] to-[#a43a3e] p-7 text-white shadow-xl sm:p-10 lg:p-12">
          <CircleRings className="-right-36 -top-36" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <div>
              <Eyebrow dark>{content.sections.howItWorks}</Eyebrow>
              <h3 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
                {solution.cardTitle}
              </h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-white/75">
              {solution.cardDescription}
            </p>
          </div>
          <div className="relative mt-8 grid gap-3 md:grid-cols-3">
            {content.steps.map(({ title, description, icon }, index) => {
              const Icon = icons[icon];
              return (
                <article
                  key={title}
                  className="rounded-2xl border border-white/15 bg-white/8 p-5"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-white/55">
                    {content.sections.step} 0{index + 1}
                  </p>
                  <h4 className="mt-1 text-lg font-semibold">{title}</h4>
                  <p className="mt-2 text-sm leading-5 text-white/70">
                    {description}
                  </p>
                </article>
              );
            })}
          </div>
          <div className="relative mt-8 grid gap-5 border-t border-white/20 pt-7 sm:grid-cols-3">
            {content.metrics.map((metric) => (
              <div key={metric.value} className="flex items-baseline gap-3">
                <strong className="text-2xl font-semibold sm:text-3xl">
                  {metric.value}
                </strong>
                <span className="text-sm text-white/65">{metric.label}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SolutionWhy({ content }: { content: SolutionContent }) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={content.sections.whyBinokular}
          title={content.sections.whyTitle}
          description={content.sections.whyDescription}
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <article className="relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl bg-linear-to-br from-[#a71920] to-[#a43a3e] p-7 text-white shadow-lg sm:p-9">
            <CircleRings className="-right-28 -top-40 opacity-70" />
            <p className="relative z-10 flex items-center gap-3 font-semibold">
              <span className="rounded-xl border border-white/20 bg-white/10 p-3">
                <Database className="size-5" />
              </span>
              {content.sections.trackedTitle}
            </p>
            <div className="relative z-10">
              <strong className="block text-5xl font-semibold">
                {content.sections.trackedValue}
              </strong>
              <p className="mt-3 text-sm text-white/75">
                {content.sections.archiveDescription}
              </p>
            </div>
          </article>
          <div className="grid gap-4">
            {content.differentiators.map(({ title, description, icon }) => {
              const Icon = icons[icon];
              return (
                <article
                  key={title}
                  className="flex items-center gap-5 rounded-3xl border border-border bg-white p-6 shadow-sm"
                >
                  <span className="rounded-xl bg-primary p-3 text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#35100f]">{title}</h3>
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

export function SolutionAudience({ content }: { content: SolutionContent }) {
  return (
    <section className="bg-[#f4f4f6] py-16 sm:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div>
            <Eyebrow>{content.sections.whoItsFor}</Eyebrow>
            <h2 className="mt-4 max-w-sm text-4xl font-bold leading-tight tracking-tight text-[#35100f]">
              {content.sections.audienceTitle}
            </h2>
            <p className="mt-4 max-w-sm text-primary">
              {content.sections.audienceDescription}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {content.audiences.map(({ title, description, icon }) => {
              const Icon = icons[icon];
              return (
                <article
                  key={title}
                  className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm"
                >
                  <span className="h-fit rounded-xl bg-primary p-3 text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#35100f]">{title}</h3>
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

export function SolutionProducts({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow={content.sections.ourProducts}
          title={content.sections.productSectionTitle}
          description={content.sections.productSectionDescription}
        />
        <div className="mt-10 grid gap-6">
          {solution.products.map((product) => (
            <article
              key={product.title}
              className="rounded-4xl border border-border bg-white p-5 shadow-sm sm:p-8"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
                <div>
                  <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
                    {product.label}
                  </span>
                  <h3 className="mt-4 text-3xl font-semibold text-[#35100f]">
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
                        {content.sections.confidentDecisions}
                      </h4>
                      <p className="mt-1 text-sm leading-5 text-white/80">
                        {content.sections.confidentDescription}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={product.href}
                    className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                  >
                    {content.sections.learnMore} {product.title}{" "}
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </div>
                <dl className="divide-y divide-border rounded-2xl border border-primary/70 bg-[#f7f7f8] px-5">
                  {content.productFacts.map(({ label, value }) => (
                    <div key={label} className="py-4">
                      <dt className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {label}
                      </dt>
                      <dd className="mt-1 text-sm leading-5 text-[#35100f]">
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

export function SolutionContact({
  solution,
  content,
}: {
  solution: Solution;
  content: SolutionContent;
}) {
  const HeroIcon = icons[solution.icon];
  return (
    <section className="pb-8 pt-8">
      <Container>
        <div className="relative overflow-hidden rounded-4xl bg-linear-to-r from-[#a71920] via-[#a52b30] to-[#d39394] p-8 text-white sm:p-12 lg:p-14">
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white/75">
              {content.sections.footerEyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {solution.bannerTitle}
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-white/80">
              {solution.bannerDescription}
            </p>
            <Link
              href="/trial-submission"
              className="mt-6 inline-flex items-center gap-2 rounded-[10px] border border-white/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-primary"
            >
              {content.sections.trial}{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="pointer-events-none absolute -bottom-16 -right-5 hidden size-64 items-center justify-center rounded-full border border-white/20 text-white/15 md:flex">
            <HeroIcon className="size-28" aria-hidden="true" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#35100f] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-base leading-6 text-primary">{description}</p>
    </header>
  );
}

function CircleRings({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute size-80 ${className}`}
    >
      <span className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <span className="absolute left-1/2 top-1/2 size-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <span className="absolute left-1/2 top-1/2 size-128 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
    </div>
  );
}

function Eyebrow({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wide ${dark ? "border-white/30 text-white/80" : "border-border text-primary"}`}
    >
      {children}
    </span>
  );
}
