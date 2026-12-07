import {Container} from '@/components/layout/container';
import type {AboutContent} from '@/data/about';


export function AboutStorySection({content}: {content: AboutContent}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <span className="inline-flex rounded-full border border-line-strong px-3 py-1 text-xs font-medium uppercase tracking-wide text-primary">{content.storyEyebrow}</span>
            <h2 className="mt-6 max-w-md font-heading text-3xl font-semibold leading-tight tracking-tight text-[#1b191b] sm:text-4xl">{content.storyTitle}</h2>
            <blockquote className="mt-8 max-w-md border-l-[3px] border-primary py-1 pl-5 font-heading text-xl font-medium leading-7 text-content-strong sm:text-2xl sm:leading-8">{content.quote}</blockquote>
          </div>
          <div>
            <p className="text-xl leading-7 text-content-strong sm:text-2xl sm:leading-8">{content.intro}</p>
            <p className="mt-6 text-base leading-7 text-content">{content.history}</p>
            <p className="mt-6 text-[10px] font-semibold uppercase tracking-wide text-content-faint">{content.started}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {content.historyStats.map((stat) => <div key={stat.value} className="rounded-[18px] bg-surface-muted px-5 py-5"><strong className="font-heading text-3xl font-semibold text-primary">{stat.value}</strong><p className="mt-1 text-xs leading-5 text-content-muted">{stat.label}</p></div>)}
            </div>
            {content.storyParagraphs.map((paragraph) => <p key={paragraph} className="mt-7 text-base leading-7 text-content">{paragraph}</p>)}
            <p className="mt-7 flex items-center gap-3 text-sm font-semibold text-[#343135]"><span className="h-[2px] w-8 bg-primary" />{content.teamSignature}</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
