import { getTrialSubmissionContent } from "@/data/trial-submission";
import { TrialRequestForm } from "./trial-request-form";

export function TrialSubmissionPage({ locale }: { locale: string }) {
  const { hero, form } = getTrialSubmissionContent(locale);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-palette-grey-normal text-white before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:bg-[radial-gradient(ellipse_at_48%_100%,rgba(136,27,34,.48),transparent_52%)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[.075] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:84px_84px]"
        />
        <div className="mx-auto max-w-[1440px] px-5 pb-44 pt-16 text-center sm:px-8 sm:pt-20 lg:px-12 lg:pb-52 lg:pt-24">
          <span className="inline-flex rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-brand-blush sm:text-sm">
            {hero.eyebrow}
          </span>
          <h1 className="mx-auto mt-7 max-w-6xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-white/70">
            {hero.description}
          </p>
          <ol
            className="mx-auto mt-8 flex max-w-4xl flex-wrap items-center justify-center gap-2 sm:mt-10 sm:gap-3"
            aria-label={hero.stepsLabel}
          >
            {hero.steps.map((step, index) => (
              <li
                key={step}
                className="flex items-center gap-2 text-sm sm:gap-3 sm:text-base"
              >
                <span className="inline-flex min-h-11 items-center gap-3 rounded-full border border-white/15 bg-white/[.07] py-1.5 pl-2 pr-4 text-white/90">
                  <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  {step}
                </span>
                {index < hero.steps.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="px-0.5 text-xl text-white/45"
                  >
                    ›
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="relative mx-auto -mt-28 max-w-[1240px] px-4 pb-20 sm:-mt-36 sm:px-6 lg:-mt-40 lg:px-8 lg:pb-28">
        <TrialRequestForm content={form} />
      </div>
    </>
  );
}
