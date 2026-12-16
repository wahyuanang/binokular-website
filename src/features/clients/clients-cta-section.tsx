import {ArrowRight} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {Button} from '@/components/ui/button';
import type {ClientPageContent} from '@/data/clients';


export function ClientsCtaSection({content}: {content: ClientPageContent}) {
  return (
    <section className="bg-white py-12 sm:py-16">
      <Container>
        <div className="rounded-[28px] bg-palette-grey-normal px-6 py-10 text-center text-white sm:px-12 sm:py-14" style={{backgroundImage: 'radial-gradient(ellipse at left,rgba(150,25,34,.48),transparent 48%)'}}>
          <h2 className="mx-auto max-w-4xl whitespace-pre-line font-heading text-3xl font-semibold leading-tight sm:text-4xl">{content.ctaTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-7 text-white/65">{content.ctaDescription}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Button asChild size="xl"><Link href="/trial-submission">{content.ctaPrimary} <ArrowRight aria-hidden="true" /></Link></Button><Button asChild variant="outline-light" size="xl"><Link href="/trial-submission">{content.ctaSecondary}</Link></Button></div>
        </div>
      </Container>
    </section>
  );
}
