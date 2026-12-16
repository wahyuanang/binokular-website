import Image from 'next/image';
import {
  Building2, CarFront, Cpu, Factory, HardHat, Landmark, Pickaxe, Plane, RadioTower, ShoppingBasket, TrendingUp, Wheat, Zap, Luggage,
  type LucideIcon,
} from 'lucide-react';
import {Container} from '@/components/layout/container';
import {clientIndustries, clientLogos, type ClientIndustryId, type ClientPageContent} from '@/data/clients';

const industryIcons: Record<ClientIndustryId, LucideIcon> = {
  retail: ShoppingBasket, energy: Zap, mining: Pickaxe, agriculture: Wheat, fmcg: Factory, automotive: CarFront,
  finance: TrendingUp, government: Landmark, infrastructure: Building2, construction: HardHat, telecommunications: RadioTower,
  technology: Cpu, transportation: Plane, tourism: Luggage,
};

const industries: readonly {id: ClientIndustryId; featured?: boolean; image?: string}[] = clientIndustries;
const featuredIndustries = industries.filter((industry) => industry.featured);
const otherIndustries = industries.filter((industry) => !industry.featured);

export function ClientsShowcaseSection({content}: {content: ClientPageContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-white pb-12 pt-10 sm:pb-14 sm:pt-14">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(179,34,42,.11),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{backgroundImage: 'linear-gradient(rgba(179,34,42,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(179,34,42,.06) 1px,transparent 1px)', backgroundSize: '72px 72px'}} />
      <Container>
        <header className="text-center">
          <span className="inline-flex rounded-full border border-[#d9d5d6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">{content.heroEyebrow}</span>
          <h1 className="mx-auto mt-4 max-w-3xl font-heading text-3xl font-semibold leading-tight tracking-tight text-heading sm:text-5xl">{content.heroTitle}</h1>
          <p className="mx-auto mt-3 max-w-3xl text-base leading-7 text-content sm:text-lg">{content.heroDescription}</p>
        </header>

        <div className="mt-7 grid grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-6">
          {clientLogos.map((client) => (
            <div key={client.name} className="flex h-16 items-center justify-center rounded-xl border border-palette-grey-light bg-white/85 px-3 py-2.5 sm:h-[72px] sm:px-4">
              <Image src={client.image} alt={client.name} width={160} height={64} className="max-h-9 w-full object-contain grayscale opacity-70 transition-opacity hover:opacity-100" />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-content-faint sm:text-left">{content.moreClients}</p>

        <div className="mt-9 border-t border-palette-grey-light pt-8 sm:mt-10 sm:pt-9">
          <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
            <div>
              <span className="inline-flex rounded-full border border-primary/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">{content.industriesEyebrow}</span>
              <h2 className="mt-3 max-w-2xl font-heading text-2xl font-semibold leading-tight text-heading sm:text-3xl">{content.industriesTitle}</h2>
              <p className="mt-2 max-w-2xl text-base leading-6 text-content-muted">{content.industriesDescription}</p>
            </div>
            <div className="flex items-center gap-4 rounded-2xl border border-primary/15 bg-[#fbf3f2] px-5 py-4 lg:max-w-sm">
              <p className="font-heading text-4xl font-semibold leading-none text-primary">{industries.length}</p>
              <div>
                <p className="text-sm font-semibold text-heading">{content.sectorCountLabel}</p>
                <p className="mt-0.5 text-xs leading-5 text-content-muted">{content.sectorSummary}</p>
              </div>
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {featuredIndustries.map((industry) => {
              const Icon = industryIcons[industry.id];
              const image = industry.image;
              const note = content.industryNotes[industry.id as keyof typeof content.industryNotes];
              return (
                <li key={industry.id} className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-2xl bg-palette-grey-normal p-3.5 text-white sm:aspect-[3/2] sm:p-4">
                  {image ? (
                    <Image src={image} alt="" fill quality={90} sizes="(min-width:1024px) 280px, 50vw" className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105" />
                  ) : (
                    <>
                      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,rgba(179,34,42,.55),transparent_60%)]" />
                      <Icon className="absolute -right-3 -top-3 -z-10 size-28 text-white/10" strokeWidth={1.2} aria-hidden="true" />
                    </>
                  )}
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                  <span className="mb-auto inline-flex size-8 items-center justify-center rounded-lg bg-white/15 backdrop-blur-sm">
                    <Icon className="size-4" strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-base font-semibold leading-tight sm:text-lg">{content.industries[industry.id]}</h3>
                  {note ? <p className="mt-1 hidden text-xs leading-5 text-white/75 sm:block">{note}</p> : null}
                </li>
              );
            })}
          </ul>

          <div className="mt-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-content-faint">{content.otherSectorsLabel}</p>
            <ul className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
              {otherIndustries.map((industry) => {
                const Icon = industryIcons[industry.id];
                return (
                  <li key={industry.id} className="flex min-w-0 items-start gap-2 rounded-xl border border-palette-grey-light bg-white px-3 py-3 text-xs leading-5 font-medium text-heading sm:inline-flex sm:items-center sm:rounded-full sm:py-1.5 sm:text-sm">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary sm:mt-0" strokeWidth={1.8} aria-hidden="true" />
                    {content.industries[industry.id]}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
