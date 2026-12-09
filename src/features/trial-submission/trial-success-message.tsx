'use client';

import {Check} from 'lucide-react';
import {Link} from '@/i18n/navigation';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogDescription, DialogTitle} from '@/components/ui/dialog';
import type {TrialFormContent} from '@/data/trial-submission';

/** Confirmation after a request is sent. A real dialog: Esc and the close button dismiss it, and focus stays inside. */
export function TrialSuccessMessage({content, onClose}: {content: TrialFormContent['success']; onClose: () => void}) {
  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent
        overlayClassName="bg-palette-grey-normal/90"
        className="max-h-[calc(100dvh-1.5rem)] max-w-[560px] grid-cols-[minmax(0,1fr)] justify-items-center gap-0 overflow-y-auto rounded-[28px] border-0 bg-white px-6 py-10 text-center text-palette-grey-normal shadow-2xl sm:px-12 sm:py-14 [&>button:last-child]:right-4 [&>button:last-child]:top-4 [&>button:last-child]:grid [&>button:last-child]:size-10 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-surface-muted [&>button:last-child]:opacity-100"
      >
        <span className="grid size-24 place-items-center rounded-full bg-palette-red-light">
          <span className="grid size-14 place-items-center rounded-full bg-primary text-white"><Check className="size-8" aria-hidden="true" /></span>
        </span>
        <DialogTitle className="mt-7 font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{content.title}</DialogTitle>
        <DialogDescription className="mt-4 max-w-md text-base leading-7 text-content sm:text-lg sm:leading-8">{content.description}</DialogDescription>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild variant="outline" size="xl" className="h-12 border-line-strong text-base"><Link href="/insight">{content.readInsights}</Link></Button>
          <Button asChild size="xl" className="h-12 text-base"><Link href="/">{content.backHome}</Link></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
