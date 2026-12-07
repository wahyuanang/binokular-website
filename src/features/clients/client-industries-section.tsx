import {Container} from '@/components/layout/container';
import type {ClientPageContent} from '@/data/clients';


export function ClientIndustriesSection({content}: {content: ClientPageContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-palette-grey-normal py-16 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(133,28,36,.38),transparent_70%)]" />
      <Container>
        <div className="grid gap-5 md:grid-cols-2 md:items-end">
          <div><span className="inline-flex rounded-full border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-blush">{content.industriesEyebrow}</span><h2 className="mt-6 max-w-2xl font-heading text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{content.industriesTitle}</h2></div>
          <p className="max-w-xl text-base leading-7 text-white/65 md:justify-self-end sm:text-lg">{content.industriesDescription}</p>
        </div>
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4">
          {content.industries.map((industry, index) => <li key={industry} className="flex min-h-32 flex-col justify-between rounded-[22px] border border-white/10 bg-white/[0.055] p-5 transition-colors hover:border-white/20 hover:bg-white/[0.09] sm:min-h-36 sm:p-7"><span className="text-sm font-semibold text-brand-blush">{String(index + 1).padStart(2, '0')}</span><span className="font-heading text-xl font-semibold sm:text-2xl">{industry}</span></li>)}
        </ol>
      </Container>
    </section>
  );
}
