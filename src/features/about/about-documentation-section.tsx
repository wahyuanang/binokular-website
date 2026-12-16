import {Image as ImageIcon} from 'lucide-react';
import {Container} from '@/components/layout/container';
import type {AboutContent} from '@/data/about';


const documentationItems = [1, 2, 3, 4, 5];

export function AboutDocumentationSection({content}: {content: AboutContent}) {
  return (
    <section className="bg-surface-muted py-16 sm:py-24">
      <Container>
        <div className="grid gap-5 md:grid-cols-2 md:items-end">
          <div>
            <span className="inline-flex rounded-full border border-line-strong px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">{content.documentationEyebrow}</span>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{content.documentationTitle}</h2>
          </div>
          <p className="max-w-xl text-lg leading-7 text-content-muted md:justify-self-end">{content.documentationDescription}</p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-3 sm:h-[400px] sm:grid-cols-2 sm:gap-4 lg:h-[440px] lg:gap-5">
          <div role="img" aria-label={`${content.documentationImage} 1`} className="relative flex aspect-[4/3] min-h-0 items-center sm:aspect-auto justify-center overflow-hidden rounded-[18px] bg-[#ededee] text-center sm:rounded-[22px]">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(179,34,42,.07),transparent_65%)]" />
            <div className="relative flex flex-col items-center gap-2 text-[#aaa9ac]"><ImageIcon className="size-6 sm:size-7" strokeWidth={1.6} aria-hidden="true" /><span className="text-[10px] sm:text-xs">{content.documentationImage} 1</span></div>
          </div>
          <div className="grid min-h-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:grid-rows-2 sm:gap-4 lg:gap-5">
          {documentationItems.slice(1).map((item) => (
            <div key={item} role="img" aria-label={`${content.documentationImage} ${item}`} className="relative flex aspect-[4/3] min-h-0 items-center sm:aspect-auto justify-center overflow-hidden rounded-[18px] bg-[#ededee] text-center sm:rounded-[22px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(179,34,42,.07),transparent_65%)]" />
              <div className="relative flex flex-col items-center gap-2 text-[#aaa9ac]">
                <ImageIcon className="size-6 sm:size-7" strokeWidth={1.6} aria-hidden="true" />
                <span className="text-[10px] sm:text-xs">{content.documentationImage} {item}</span>
              </div>
            </div>
          ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
