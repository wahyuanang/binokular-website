import {Container} from '@/components/layout/container';
import type {ClientPageContent} from '@/data/clients';


export function ClientsHeroSection({content}: {content: ClientPageContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-12 pt-14 sm:pb-16 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(179,34,42,.12),transparent_58%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-60" style={{backgroundImage: 'linear-gradient(rgba(179,34,42,.065) 1px,transparent 1px),linear-gradient(90deg,rgba(179,34,42,.065) 1px,transparent 1px)', backgroundSize: '72px 72px'}} />
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[#d9d5d6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">{content.heroEyebrow}</span>
          <h1 className="mx-auto mt-7 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight text-heading sm:text-5xl lg:text-7xl">{content.heroTitle}</h1>
          <p className="mx-auto mt-6 max-w-4xl text-base leading-7 text-content sm:text-lg sm:leading-8">{content.heroDescription}</p>
        </div>
      </Container>
    </section>
  );
}
