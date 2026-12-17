'use client';

import {ArrowRight, Building2, Layers2, LockKeyhole, Mail, Phone, UserRound} from 'lucide-react';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger} from '@/components/ui/dialog';

const fieldClass = 'h-12 w-full rounded-xl border border-[#e1e1e4] bg-white pl-11 pr-4 text-sm outline-none placeholder:text-[#98989b] focus:border-primary focus:ring-2 focus:ring-primary/15';

export function SubscribeDialog() {
  const t = useTranslations('home.subscribe');
  const hero = useTranslations('home.hero');
  const [submitted, setSubmitted] = useState(false);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="md" className="px-6 font-heading font-semibold">{hero('primaryCta')} <ArrowRight className="size-4" aria-hidden="true" /></Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] max-w-[678px] gap-0 overflow-y-auto overflow-x-hidden rounded-[26px] border-0 bg-white p-0 shadow-2xl [&>button:last-child]:right-5 [&>button:last-child]:top-5 [&>button:last-child]:grid [&>button:last-child]:size-9 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-white/15 [&>button:last-child]:text-white [&>button:last-child]:opacity-100 [&>button:last-child>svg]:size-4">
        <div className="bg-primary px-8 pb-9 pt-10 text-center text-white sm:px-12">
          <DialogTitle className="font-heading text-3xl font-semibold sm:text-[34px]">{t('title')}</DialogTitle>
          <DialogDescription className="mx-auto mt-2 max-w-md text-sm leading-5 text-white/90 sm:text-base">{t('description')}</DialogDescription>
        </div>
        <form className="grid gap-5 px-6 pb-8 pt-7 sm:grid-cols-2 sm:gap-x-5 sm:px-11 sm:pt-8" onSubmit={(event) => {event.preventDefault(); setSubmitted(true);}} onChange={() => setSubmitted(false)}>
          <label className="text-sm font-medium text-content-strong">{t('name')} <span className="text-primary">*</span><span className="relative mt-2 block"><UserRound className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-content-muted" aria-hidden="true" /><input name="name" autoComplete="name" required placeholder={t('namePlaceholder')} className={fieldClass} /></span></label>
          <label className="text-sm font-medium text-content-strong">{t('company')} <span className="text-primary">*</span><span className="relative mt-2 block"><Building2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-content-muted" aria-hidden="true" /><input name="company" autoComplete="organization" required placeholder={t('companyPlaceholder')} className={fieldClass} /></span></label>
          <label className="text-sm font-medium text-content-strong">{t('phone')} <span className="text-primary">*</span><span className="relative mt-2 block"><Phone className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-content-muted" aria-hidden="true" /><input name="phone" type="tel" autoComplete="tel" required placeholder={t('phonePlaceholder')} className={fieldClass} /></span></label>
          <label className="text-sm font-medium text-content-strong">{t('email')} <span className="text-primary">*</span><span className="relative mt-2 block"><Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-content-muted" aria-hidden="true" /><input name="email" type="email" autoComplete="email" required placeholder={t('emailPlaceholder')} className={fieldClass} /></span></label>
          <label className="text-sm font-medium text-content-strong sm:col-span-2">{t('source')} <span className="text-primary">*</span><span className="relative mt-2 block"><Layers2 className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-content-muted" aria-hidden="true" /><select name="source" required defaultValue="" className={fieldClass}><option value="" disabled>{t('sourcePlaceholder')}</option><option value="social">{t('sources.social')}</option><option value="search">{t('sources.search')}</option><option value="colleague">{t('sources.colleague')}</option><option value="event">{t('sources.event')}</option><option value="other">{t('sources.other')}</option></select></span></label>
          <div className="pt-1 sm:col-span-2"><Button type="submit" className="h-11 w-full rounded-xl font-semibold">{t('submit')} <ArrowRight className="size-4" aria-hidden="true" /></Button>{submitted && <p role="status" className="mt-3 text-sm text-primary">{t('notConnected')}</p>}<p className="mt-4 flex items-center gap-2 text-xs text-content-muted"><LockKeyhole className="size-3.5" aria-hidden="true" />{t('privacy')}</p></div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
