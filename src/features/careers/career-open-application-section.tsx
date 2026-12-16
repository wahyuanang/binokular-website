import {Container} from '@/components/layout/container';
import type {CareerContent} from '@/data/careers';

export function CareerOpenApplicationSection({content}: {content: CareerContent}) {
  return (
    <section id="open-application" className="scroll-mt-20 pb-16 sm:pb-24">
      <Container>
        <div className="rounded-[28px] bg-palette-grey-normal px-6 py-14 text-center text-white sm:px-12 sm:py-20" style={{backgroundImage: 'radial-gradient(ellipse at left,rgba(150,25,34,.48),transparent 48%)'}}>
          <h2 className="mx-auto max-w-3xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">{content.ctaTitle}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-7 text-white/65">{content.ctaDescription}</p>
        </div>
      </Container>
    </section>
  );
}
