'use client';

import {Facebook, Link2, Linkedin, Mail, Share2, X} from 'lucide-react';
import {useTranslations} from 'next-intl';
import {Button} from '@/components/ui/button';
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from '@/components/ui/dialog';
import {WhatsAppIcon} from '@/components/icons/whatsapp-icon';
import {useCopyToClipboard} from '@/hooks/use-copy-to-clipboard';
import {insightArticle} from '@/data/insights';
import {openShareWindow, type ShareNetwork} from './insight-share-url';

type InsightShareDialogProps = {
  title: string;
  description: string;
  /** Path including the locale, e.g. `/en/insight/2026/11/20/slug`. */
  articlePath: string;
};

const networks: ReadonlyArray<{name: ShareNetwork; icon: React.ReactNode}> = [
  {name: 'WhatsApp', icon: <WhatsAppIcon className="size-4" />},
  {name: 'LinkedIn', icon: <Linkedin className="size-4" />},
  {name: 'X', icon: <X className="size-4" />},
  {name: 'Facebook', icon: <Facebook className="size-4 fill-current" />},
  {name: 'Email', icon: <Mail className="size-4" />},
];

export function InsightShareDialog({title, description, articlePath}: InsightShareDialogProps) {
  const t = useTranslations('insight');
  const {copied, copy} = useCopyToClipboard({fallbackPrompt: t('copyPrompt')});
  const displayUrl = `binokular.net${articlePath}`;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline-primary" className="shrink-0">
          <Share2 aria-hidden="true" /> {t('share')}
        </Button>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        overlayClassName="bg-palette-grey-normal/95"
        className="max-h-[calc(100dvh-1.5rem)] max-w-[560px] gap-0 overflow-hidden rounded-[24px] border-0 bg-white p-4 text-palette-grey-normal shadow-2xl sm:rounded-[28px] sm:p-6 [&>button:last-child]:right-5 [&>button:last-child]:top-5 [&>button:last-child]:grid [&>button:last-child]:size-12 [&>button:last-child]:place-items-center [&>button:last-child]:rounded-full [&>button:last-child]:bg-surface-muted [&>button:last-child]:opacity-100 [&>button:last-child>svg]:size-5 sm:[&>button:last-child]:right-8 sm:[&>button:last-child]:top-8"
      >
        <DialogHeader className="mb-4 pr-12 text-left sm:mb-5">
          <DialogTitle className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">{t('shareDialog.title')}</DialogTitle>
        </DialogHeader>

        <div className="overflow-hidden rounded-[22px] border border-palette-grey-light bg-white sm:rounded-[28px]">
          <div className="relative h-[190px] overflow-hidden bg-[#211719] px-5 py-4 text-white sm:h-[220px] sm:px-7 sm:py-5">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px),radial-gradient(ellipse_at_100%_80%,#7d2229,transparent_60%)] bg-[size:56px_56px,56px_56px,cover]" />
            <div className="relative z-10 flex items-center gap-2 text-sm font-semibold sm:text-base">
              <span className="tracking-tight">binokular</span>
              <span className="text-xs font-normal text-primary">media monitoring</span>
            </div>
            <span className="relative mt-3 inline-flex max-w-[55%] truncate rounded-full bg-primary px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white">{insightArticle.category}</span>
            <h3 className="relative mt-2 line-clamp-2 max-w-[58%] font-heading text-base font-semibold leading-tight sm:max-w-[62%] sm:text-2xl">{title}</h3>
            <p className="relative mt-2 text-[9px] text-white/65">binokular.net/insight <span className="px-1">·</span> {insightArticle.date}</p>

            <div className="absolute right-3 top-[18%] z-10 w-[36%] rounded-xl bg-white p-2.5 text-content-strong shadow-lg sm:right-6 sm:w-[32%] sm:p-3">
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
            <div className="absolute bottom-[12%] right-[6%] z-10 rounded-xl bg-white px-3 py-2 text-content-strong shadow-lg sm:right-[7%] sm:px-4 sm:py-2.5">
              <p className="text-[8px] text-[#858388] sm:text-[9px]">{t('totalMentions')}</p>
              <strong className="mt-0.5 block text-base leading-none sm:text-xl">{insightArticle.mentions}</strong>
              <span className="mt-1 block text-[8px] font-semibold text-primary sm:text-[9px]">{t('vsLastWeek', {growth: insightArticle.growth})}</span>
            </div>
          </div>
          <div className="border-t-[3px] border-primary bg-surface-muted px-4 py-3 sm:px-5 sm:py-4">
            <p className="text-[9px] font-medium uppercase tracking-wide text-content-subtle">BINOKULAR.NET</p>
            <p className="mt-1 line-clamp-1 font-heading text-sm font-semibold sm:text-base">{title}</p>
            <p className="mt-1 line-clamp-1 text-xs leading-5 text-content">{description}</p>
          </div>
        </div>

        <p className="mt-4 text-sm text-content">{t('shareDialog.shareTo')}</p>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {networks.map(({name, icon}) => (
            <button key={name} type="button" onClick={() => openShareWindow(name, title)} className="group flex min-w-0 flex-col items-center gap-1 text-[10px] text-[#373539]">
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
