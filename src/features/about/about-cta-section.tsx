import {ArrowRight} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import type {AboutContent} from '@/data/about';


export function AboutCtaSection({content}: {content: AboutContent}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="rounded-[28px] bg-palette-grey-normal px-6 py-14 text-center text-white sm:px-12 sm:py-20" style={{backgroundImage: 'radial-gradient(ellipse at left,rgba(150,25,34,.48),transparent 48%)'}}>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">{content.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/65 sm:text-base">{content.ctaDescription}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild><Link href="/trial-submission">{content.ctaPrimary} <ArrowRight className="size-4" aria-hidden="true" /></Link></Button>
            <Button asChild variant="outline-light"><Link href="/trial-submission">{content.ctaSecondary}</Link></Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
