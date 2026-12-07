import {Check} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Button} from '@/components/ui/button';
import type {TrialFormContent} from '@/data/trial-submission';

export function TrialSuccessMessage({content}: {content: TrialFormContent['success']}) {
  return (
    <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-black/70 px-4 py-8 text-center text-palette-grey-normal" role="presentation">
      <section className="w-full max-w-[650px] rounded-4xl bg-white px-6 py-12 shadow-2xl sm:px-12 sm:py-16" role="dialog" aria-modal="true" aria-labelledby="request-success-title" aria-describedby="request-success-description">
        <span className="mx-auto grid size-28 place-items-center rounded-full bg-palette-red-light">
          <span className="grid size-16 place-items-center rounded-full bg-primary text-white"><Check className="size-9" aria-hidden="true" /></span>
        </span>
        <h2 id="request-success-title" className="mt-8 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{content.title}</h2>
        <p id="request-success-description" className="mx-auto mt-5 max-w-lg text-lg leading-8 text-content">{content.description}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row">
          <Button asChild variant="outline" size="xl" className="h-12 border-line-strong text-base"><Link href="/insight">{content.readInsights}</Link></Button>
          <Button asChild size="xl" className="h-12 text-base"><Link href="/">{content.backHome}</Link></Button>
        </div>
      </section>
    </div>
  );
}
