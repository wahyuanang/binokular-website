'use client';

import {Facebook, Link2, Mail, Share2, X} from 'lucide-react';
import {ThreadsIcon} from '@/components/icons/threads-icon';
import {useLocale, useTranslations} from 'next-intl';
import {formatDate} from '@/lib/locale';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';
import {useCopyToClipboard} from '@/hooks/use-copy-to-clipboard';
import {getInsightArticleMeta, insightArticle} from '@/data/insights';
import {openShareWindow, type ShareNetwork} from './insight-share-url';

type InsightShareDialogProps = {
  title: string;
  description: string;
  /** Path including the locale, e.g. `/en/insight/2026/11/20/slug`. */
  articlePath: string;
  compact?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideTrigger?: boolean;
};

const networks: ReadonlyArray<{name: ShareNetwork; icon: React.ReactNode}> = [
  {name: 'WhatsApp', icon: <WhatsAppIcon className="size-4" />},
  {name: 'Threads', icon: <ThreadsIcon className="size-4" />},
  {name: 'X', icon: <X className="size-4" />},
  {name: 'Facebook', icon: <Facebook className="size-4 fill-current" />},
  {name: 'Email', icon: <Mail className="size-4" />},
];

export function InsightShareDialog({title, description, articlePath, compact = false, open, onOpenChange, hideTrigger = false}: InsightShareDialogProps) {
  const t = useTranslations('insight');
  const locale = useLocale();
  const meta = getInsightArticleMeta(locale);
  const tagline = useTranslations('footer')('tagline');
  const {copied, copy} = useCopyToClipboard({fallbackPrompt: t('copyPrompt')});
  const displayUrl = `binokular.net${articlePath}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {!hideTrigger && <DialogTrigger asChild>
        {compact ? (
          <Button variant="outline-primary" aria-label={t('share')} title={t('share')} className="grid size-10 shrink-0 place-items-center rounded-full border-0 bg-primary p-0 text-white hover:bg-primary-hover">
            <Link2 aria-hidden="true" className="size-4" />
          </Button>
        ) : (
          <Button variant="outline-primary" className="shrink-0">
            <Share2 aria-hidden="true" /> {t('share')}
          </Button>
        )}
      </DialogTrigger>}
      <DialogContent
        aria-describedby={undefined}
        overlayClassName="bg-palette-grey-normal/95"
        className="max-h-[calc(100dvh-1.5rem)] max-w-[560px] grid-cols-[minmax(0,1fr)] gap-0 overflow-y-auto overflow-x-hidden rounded-[24px] border-0 bg-white p-4 text-palette-grey-normal shadow-2xl sm:rounded-[28px] sm:p-6 [&>button:last-child]:right-5 [&>button:last-child]:top-5 [&>button:last-child]:grid [&>button:last-child]:size-12 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-surface-muted [&>button:last-child]:opacity-100 [&>button:last-child>svg]:size-5 sm:[&>button:last-child]:right-8 sm:[&>button:last-child]:top-8"
      >
        <DialogHeader className="mb-4 pr-12 text-left sm:mb-5">
          <DialogTitle className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">{t('shareDialog.title')}</DialogTitle>
        </DialogHeader>

        <div className="overflow-hidden rounded-[22px] border border-palette-grey-light bg-white sm:rounded-[28px]">
          <div className="relative h-[190px] overflow-hidden bg-[#211719] px-5 py-4 text-white sm:h-[220px] sm:px-7 sm:py-5">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px),radial-gradient(ellipse_at_100%_80%,#7d2229,transparent_60%)] bg-[size:56px_56px,56px_56px,cover]" />
            <div className="relative z-10 flex items-center gap-2 text-sm font-semibold sm:text-base">
              <span className="tracking-tight">binokular</span>
              <span className="text-xs font-normal text-primary">{tagline}</span>
            </div>
            <span className="relative mt-3 inline-flex max-w-[55%] truncate rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{meta.category}</span>
            <h3 className="relative mt-2 line-clamp-2 max-w-[58%] font-heading text-base font-semibold leading-tight sm:max-w-[62%] sm:text-2xl">{title}</h3>
            <p className="relative mt-2 text-[9px] text-white/65">binokular.net/insight <span className="px-1">·</span> {formatDate(insightArticle.date, locale)}</p>

            <div className="absolute right-3 top-1/2 z-10 w-[38%] -translate-y-1/2 rounded-xl bg-white p-2.5 text-content-strong shadow-lg sm:right-6 sm:w-[32%] sm:p-3">
              <p className="text-[9px] font-semibold sm:text-xs">{t('shareDialog.publicSentiment')}</p>
              <div className="mt-2 space-y-1.5">
                {insightArticle.sentiment.map(({key, value, color}) => (
                  <div key={key} className="grid grid-cols-[40px_1fr_24px] items-center gap-1.5 text-[8px] sm:grid-cols-[48px_1fr_26px] sm:text-[9px]">
                    <span className="text-content">{t(`sentiment.${key}`)}</span>
                    <span className="h-1.5 overflow-hidden rounded-full bg-palette-red-light-hover"><i className="block h-full rounded-full" style={{width: `${value}%`, backgroundColor: color}} /></span>
                    <b>{value}%</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t-[3px] border-primary bg-surface-muted px-4 py-3 sm:px-5 sm:py-4">
            <p className="text-[9px] font-medium uppercase tracking-wide text-content-subtle">BINOKULAR.NET</p>
            <p className="mt-1 line-clamp-1 font-heading text-sm font-semibold sm:text-base">{title}</p>
            <p className="mt-1 line-clamp-1 text-xs leading-5 text-content">{description}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-content">{t('shareDialog.shareTo')}</p>
        <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
          {networks.map(({name, icon}) => (
            <button key={name} type="button" onClick={() => openShareWindow(name, title)} className="group flex min-w-0 flex-col items-center gap-1.5 rounded-lg py-1 text-[10px] text-[#373539] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:text-xs">
              <span className="grid size-9 place-items-center rounded-full bg-primary text-white transition-colors group-hover:bg-primary-hover sm:size-10">{icon}</span>
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <div className="flex h-10 min-w-0 flex-1 items-center rounded-xl border border-[#e3e3e5] bg-surface-muted px-3 text-xs text-content-muted">
            <Link2 className="mr-2 size-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{displayUrl}</span>
          </div>
          <Button onClick={() => copy(window.location.href)} className="h-10 shrink-0 px-3 text-xs sm:px-4">
            <Link2 aria-hidden="true" /> {copied ? t('shareDialog.copied') : t('shareDialog.copy')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
