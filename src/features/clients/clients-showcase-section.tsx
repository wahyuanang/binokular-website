import Image from 'next/image';
import {Building2, CarFront, Factory, Landmark, Pickaxe, RadioTower, ShoppingBasket, TrendingUp, Wheat, Zap, type LucideIcon} from 'lucide-react';
import {Container} from '@/components/layout/container';
import {clientLogos, type ClientPageContent} from '@/data/clients';

const industryVisuals: readonly LucideIcon[] = [ShoppingBasket, Factory, Building2, CarFront, Landmark, TrendingUp, RadioTower, Zap, Wheat, Pickaxe, Building2];

export function ClientsShowcaseSection({content}: {content: ClientPageContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-14 pt-12 sm:pb-16 sm:pt-16">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(179,34,42,.11),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{backgroundImage: 'linear-gradient(rgba(179,34,42,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(179,34,42,.06) 1px,transparent 1px)', backgroundSize: '72px 72px'}} />
      <Container>
        <header className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-[#d9d5d6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">{content.heroEyebrow}</span>
          <h1 className="mx-auto mt-5 max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-tight text-heading sm:text-5xl">{content.heroTitle}</h1>
          <p className="mx-auto mt-4 max-w-4xl text-lg leading-7 text-content">{content.heroDescription}</p>
        </header>

        <div className="mx-auto mt-7 grid max-w-6xl grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {clientLogos.map((client) => (
            <div key={client.name} className="flex h-[68px] items-center justify-center rounded-xl border border-palette-grey-light bg-white/85 px-4 py-3 sm:h-[76px]">
              <Image src={client.image} alt={client.name} width={160} height={64} className="max-h-9 w-full object-contain grayscale opacity-70 transition-opacity hover:opacity-100" />
            </div>
          ))}
        </div>
        <p className="mx-auto mt-3 max-w-6xl text-xs text-content-faint">{content.moreClients}</p>

        <div className="mx-auto mt-10 max-w-6xl border-t border-palette-grey-light pt-9 sm:mt-12 sm:pt-10">
          <div className="grid gap-4 sm:grid-cols-[1fr_.8fr] sm:items-end">
            <div>
              <span className="inline-flex rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">{content.industriesEyebrow}</span>
              <h2 className="mt-3 max-w-2xl font-heading text-2xl font-semibold leading-tight text-heading sm:text-3xl">{content.industriesTitle}</h2>
            </div>
            <p className="max-w-xl text-base leading-6 text-content-muted sm:justify-self-end">{content.industriesDescription}</p>
          </div>

          <ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {content.industries.map((industry, index) => {
              const Icon = industryVisuals[index] ?? Building2;
              return (
                <li key={industry} className="group overflow-hidden rounded-2xl border border-palette-grey-light bg-white transition-shadow hover:shadow-md">
                  <div className="relative flex h-20 items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#fbf0ef,#f4e5e4)]">
                    <span className="absolute size-16 rounded-full bg-white/70 blur-xl" />
                    <Icon className="relative size-8 text-primary transition-transform group-hover:scale-110" strokeWidth={1.6} aria-hidden="true" />
                    <span className="absolute right-3 top-2 text-[10px] font-semibold tracking-wide text-primary/60">{String(index + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="px-4 py-3 font-heading text-sm font-semibold text-heading sm:text-base">{industry}</h3>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
