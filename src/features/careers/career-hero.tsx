import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import type {CareerContent} from '@/data/careers';

export function CareerHero({content}: {content: CareerContent}) {
  return (
    <section className="relative isolate overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_10%,rgba(179,34,42,.12),transparent_48%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{backgroundImage: 'linear-gradient(rgba(179,34,42,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(179,34,42,.055) 1px,transparent 1px)', backgroundSize: '72px 72px'}} />
      <Container className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-14">
        <div className="max-w-xl">
          <span className="inline-flex rounded-full border border-[#d9d5d6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">{content.eyebrow}</span>
          <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight tracking-tight text-heading sm:text-5xl">{content.title}</h1>
          <p className="mt-5 text-lg leading-7 text-content">{content.description}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button asChild size="md"><a href="#open-positions">{content.seeRoles} <ArrowRight aria-hidden="true" /></a></Button>
            <a href="#open-application" className="inline-flex items-center gap-2 text-sm font-semibold text-[#211f22] hover:text-primary">{content.openApplication} <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[430px]">
          <div className="relative aspect-square">
            <Image
              src="/images/careers/Career%20hero.png"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 430px"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
