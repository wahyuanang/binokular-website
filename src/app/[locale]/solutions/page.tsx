import type {Metadata} from 'next';
import {ArrowRight, BarChart3, Globe2, Newspaper} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Container} from '@/components/layout/container';
import {solutionsOverview} from '@/data/solutions';

const icons = {newspaper: Newspaper, globe: Globe2, chart: BarChart3};

export const metadata: Metadata = {
  title: solutionsOverview.metadataTitle,
  description: solutionsOverview.metadataDescription,
};

export default function SolutionsPage() {
  return (
    <div className="pb-24 pt-16 sm:pt-24">
      <Container>
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">{solutionsOverview.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-[#35100f] sm:text-5xl">{solutionsOverview.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{solutionsOverview.description}</p>
        </header>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {solutionsOverview.cards.map(({title, description, href, icon}) => {
            const Icon = icons[icon];
            return (
            <Link key={href} href={href} className="group rounded-3xl border border-border bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
              <span className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-primary text-white"><Icon className="size-6" aria-hidden="true" /></span>
              <h2 className="text-xl font-semibold text-[#35100f]">{title}</h2>
              <p className="mt-3 min-h-[5.5rem] text-sm leading-6 text-muted-foreground">{description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">{solutionsOverview.linkLabel} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
            </Link>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
